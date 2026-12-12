// AI Chat Box v1.9.16 — Google Drive access (drive.file scope: the app only sees files it created).
// Loaded by sidepanel.html before sidepanel.js.

const DRIVE_CONFIG = {
  FOLDER_NAME: "AI Chat Box",
  BACKUP_PREFIX: "AI-Chat-Box-backup-",
  API: "https://www.googleapis.com/drive/v3",
  UPLOAD_API: "https://www.googleapis.com/upload/drive/v3",
  MULTIPART_MAX_BYTES: 4.5 * 1024 * 1024, // Use resumable upload above 4.5 MB (Drive multipart cap is 5 MB)
  PBKDF2_ITERATIONS: 600000,
  MIN_ITERATIONS: 100000,
  MAX_ITERATIONS: 2000000,
  MIN_PASSPHRASE: 8,
  KEEP_BACKUPS: 10,
  UPLOAD_CHUNK_BYTES: 8 * 1024 * 1024, // multiple of 256 KB, as Google requires for resumable chunks
  UPLOAD_RETRIES: 5,
  RETRY_BASE_MS: 1000
};
const BACKUP_FORMAT = "threadvault-encrypted-backup";

class DriveError extends Error {
  constructor(code, status = 0) {
    super(code);
    this.code = code;
    this.status = status;
  }
}

// Sign-in needs an OAuth client ID for this extension (set in manifest.json, see DRIVE_SETUP.md).
function driveIsConfigured() {
  try {
    const id = (chrome.runtime.getManifest().oauth2 || {}).client_id || "";
    return Boolean(id) && !/REPLACE_WITH/.test(id);
  } catch (_) {
    return false;
  }
}

function getDriveToken(interactive) {
  return new Promise((resolve, reject) => {
    if (!driveIsConfigured()) return reject(new DriveError("not_configured"));
    chrome.identity.getAuthToken({ interactive }, (token) => {
      if (chrome.runtime.lastError || !token) return reject(new DriveError("auth"));
      resolve(token);
    });
  });
}

function removeDriveToken(token) {
  return new Promise((resolve) => chrome.identity.removeCachedAuthToken({ token }, () => resolve()));
}

// One request with a bearer token. On 401 the cached token is dropped and the request is retried once.
async function driveRequest(url, init = {}, retry = true) {
  const token = await getDriveToken(true);
  const resp = await fetch(url, {
    ...init,
    headers: { ...(init.headers || {}), Authorization: `Bearer ${token}` }
  });
  if (resp.status === 401 && retry) {
    await removeDriveToken(token);
    return driveRequest(url, init, false);
  }
  if (!resp.ok) throw new DriveError("http", resp.status);
  return resp;
}

// Finds the AI Chat Box folder or creates it. The id is cached for the session.
let driveFolderId = null;
async function ensureDriveFolder(forceRefresh = false) {
  if (forceRefresh) driveFolderId = null;
  if (driveFolderId) return driveFolderId;
  const q = `name = '${DRIVE_CONFIG.FOLDER_NAME}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`;
  const found = await driveRequest(`${DRIVE_CONFIG.API}/files?q=${encodeURIComponent(q)}&fields=files(id,name)&spaces=drive&pageSize=10`);
  const data = await found.json();
  if (data.files && data.files[0]) {
    driveFolderId = data.files[0].id;
    return driveFolderId;
  }
  const created = await driveRequest(`${DRIVE_CONFIG.API}/files?fields=id`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: DRIVE_CONFIG.FOLDER_NAME, mimeType: "application/vnd.google-apps.folder" })
  });
  driveFolderId = (await created.json()).id;
  return driveFolderId;
}

async function uploadMultipartToFolder(folderId, name, mimeType, payloadBlob) {
  const boundary = "tv" + Math.random().toString(36).slice(2) + Date.now().toString(36);
  const metadata = JSON.stringify({ name, parents: [folderId], mimeType });
  const body = new Blob([
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n`,
    `--${boundary}\r\nContent-Type: ${mimeType}\r\n\r\n`,
    payloadBlob,
    `\r\n--${boundary}--`
  ]);
  const resp = await driveRequest(`${DRIVE_CONFIG.UPLOAD_API}/files?uploadType=multipart&fields=id,name`, {
    method: "POST",
    headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
    body
  });
  return resp.json();
}

const driveSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Next byte to send, from a 308 response's Range header ("bytes=0-N"). No header means nothing persisted.
function driveNextOffset(resp) {
  const range = resp.headers.get("Range");
  const m = range && /bytes=0-(\d+)/.exec(range);
  return m ? Number(m[1]) + 1 : 0;
}

// Asks Google how much of the session it holds. Returns {json} if the upload already completed, otherwise {offset}.
async function driveQueryUploadedOffset(sessionUrl, total) {
  let resp;
  try {
    resp = await fetch(sessionUrl, {
      method: "PUT",
      headers: { "Content-Length": "0", "Content-Range": `bytes */${total}` }
    });
  } catch (_) {
    throw new DriveError("retryable", 0);
  }
  if (resp.status === 200 || resp.status === 201) return { json: await resp.json() };
  if (resp.status === 308) return { offset: driveNextOffset(resp) };
  if (resp.status === 404 || resp.status === 410) throw new DriveError("session_gone", resp.status);
  if (resp.status === 429 || resp.status >= 500) throw new DriveError("retryable", resp.status);
  throw new DriveError("http", resp.status);
}

// Runs a status query, retrying transient failures with the same limit and backoff as chunk uploads.
async function driveQueryWithRetry(sessionUrl, total, failuresRef) {
  for (;;) {
    try {
      return await driveQueryUploadedOffset(sessionUrl, total);
    } catch (err) {
      if (!(err instanceof DriveError) || err.code !== "retryable") throw err;
      failuresRef.n++;
      if (failuresRef.n > DRIVE_CONFIG.UPLOAD_RETRIES) throw new DriveError("http", err.status || 0);
      await driveSleep(DRIVE_CONFIG.RETRY_BASE_MS * 2 ** (failuresRef.n - 1));
    }
  }
}

// Sends the payload in chunks. Transient failures (network, 429, 5xx) are retried with backoff,
// resuming from whatever Google reports as received. A 308 with a short Range resumes mid-chunk.
async function driveUploadChunks(sessionUrl, blob, mimeType) {
  const total = blob.size;
  const chunk = DRIVE_CONFIG.UPLOAD_CHUNK_BYTES;
  let offset = 0;
  let failures = 0;
  for (;;) {
    const end = Math.min(offset + chunk, total);
    try {
      let resp;
      try {
        resp = await fetch(sessionUrl, {
          method: "PUT",
          headers: { "Content-Type": mimeType, "Content-Range": `bytes ${offset}-${end - 1}/${total}` },
          body: blob.slice(offset, end)
        });
      } catch (_) {
        throw new DriveError("retryable", 0);
      }
      if (resp.status === 308) { offset = driveNextOffset(resp); failures = 0; if (offset >= total) break; continue; }
      if (resp.status === 200 || resp.status === 201) return resp.json();
      if (resp.status === 404 || resp.status === 410) throw new DriveError("session_gone", resp.status);
      if (resp.status === 429 || resp.status >= 500) throw new DriveError("retryable", resp.status);
      throw new DriveError("http", resp.status);
    } catch (err) {
      if (!(err instanceof DriveError) || err.code !== "retryable") throw err;
      failures++;
      if (failures > DRIVE_CONFIG.UPLOAD_RETRIES) throw new DriveError("http", err.status || 0);
      await driveSleep(DRIVE_CONFIG.RETRY_BASE_MS * 2 ** (failures - 1));
      const state = await driveQueryWithRetry(sessionUrl, total, { n: failures });
      if (state.json) return state.json;
      offset = state.offset;
      if (offset >= total) break;
    }
  }
  // Every byte is persisted; Google finalises the file on the last accepted chunk or on a status query.
  const done = await driveQueryWithRetry(sessionUrl, total, { n: 0 });
  if (done.json) return done.json;
  throw new DriveError("http", 0);
}

async function uploadResumableToFolder(folderId, name, mimeType, payloadBlob) {
  // A session that expired (404/410) is replaced once; the whole upload starts again.
  for (let attempt = 0; attempt < 2; attempt++) {
    const initResp = await driveRequest(`${DRIVE_CONFIG.UPLOAD_API}/files?uploadType=resumable&fields=id,name`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": mimeType,
        "X-Upload-Content-Length": String(payloadBlob.size)
      },
      body: JSON.stringify({ name, parents: [folderId], mimeType })
    });
    const sessionUrl = initResp.headers.get("Location");
    if (!sessionUrl) throw new DriveError("http", 500);
    try {
      return await driveUploadChunks(sessionUrl, payloadBlob, mimeType);
    } catch (err) {
      if (err instanceof DriveError && err.code === "session_gone" && attempt === 0) continue;
      throw err;
    }
  }
  throw new DriveError("http", 410);
}

// Upload into the AI Chat Box folder (multipart <= 4.5 MB, resumable above 4.5 MB; auto-recovers if cached folder was deleted).
async function uploadDriveFile(name, mimeType, content) {
  const payloadBlob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
  const perform = async (forceFolderRefresh) => {
    const folderId = await ensureDriveFolder(forceFolderRefresh);
    return payloadBlob.size > DRIVE_CONFIG.MULTIPART_MAX_BYTES
      ? uploadResumableToFolder(folderId, name, mimeType, payloadBlob)
      : uploadMultipartToFolder(folderId, name, mimeType, payloadBlob);
  };
  try {
    return await perform(false);
  } catch (err) {
    if (err instanceof DriveError && err.code === "http" && err.status === 404) {
      return perform(true);
    }
    throw err;
  }
}

async function listDriveBackups() {
  const perform = async (forceFolderRefresh) => {
    const folderId = await ensureDriveFolder(forceFolderRefresh);
    const q = `'${folderId}' in parents and trashed = false and name contains '${DRIVE_CONFIG.BACKUP_PREFIX}'`;
    const resp = await driveRequest(
      `${DRIVE_CONFIG.API}/files?q=${encodeURIComponent(q)}&orderBy=modifiedTime desc&fields=files(id,name,modifiedTime)&pageSize=50`
    );
    return (await resp.json()).files || [];
  };
  try {
    return await perform(false);
  } catch (err) {
    if (err instanceof DriveError && err.code === "http" && err.status === 404) {
      return perform(true);
    }
    throw err;
  }
}

// Keeps the newest KEEP_BACKUPS backups in the AI Chat Box folder and deletes the rest.
// drive.file lets the app delete the files it created.
async function pruneDriveBackups(keep = DRIVE_CONFIG.KEEP_BACKUPS) {
  const files = await listDriveBackups(); // newest first
  let removed = 0;
  for (const f of files.slice(keep)) {
    await driveRequest(`${DRIVE_CONFIG.API}/files/${encodeURIComponent(f.id)}`, { method: "DELETE" });
    removed++;
  }
  return removed;
}

async function downloadDriveFile(id) {
  const resp = await driveRequest(`${DRIVE_CONFIG.API}/files/${encodeURIComponent(id)}?alt=media`);
  return resp.text();
}

// ---------- Encryption (AES-256-GCM, key from PBKDF2-SHA256 over the passphrase) ----------
function bytesToB64(bytes) {
  const CHUNK = 0x2000;
  const parts = [];
  for (let i = 0; i < bytes.length; i += CHUNK) {
    parts.push(String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK)));
  }
  return btoa(parts.join(""));
}
function b64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
async function deriveBackupKey(passphrase, salt, iterations) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(passphrase), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}
async function encryptBackupText(plainText, passphrase) {
  if (!passphrase || passphrase.length < DRIVE_CONFIG.MIN_PASSPHRASE) throw new DriveError("passphrase_short");
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const iterations = DRIVE_CONFIG.PBKDF2_ITERATIONS;
  const key = await deriveBackupKey(passphrase, salt, iterations);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(plainText)));
  return JSON.stringify({
    format: BACKUP_FORMAT,
    version: 1,
    kdf: { name: "PBKDF2", hash: "SHA-256", iterations, salt: bytesToB64(salt) },
    cipher: { name: "AES-GCM", iv: bytesToB64(iv) },
    data: bytesToB64(ct)
  }, null, 2);
}
function isEncryptedBackupText(text) {
  try {
    return JSON.parse(text).format === BACKUP_FORMAT;
  } catch (_) {
    return false;
  }
}
async function decryptBackupText(text, passphrase) {
  let env;
  try {
    env = JSON.parse(text);
  } catch (_) {
    throw new DriveError("bad_file");
  }
  const iterations = env && env.kdf && env.kdf.iterations;
  if (env.format !== BACKUP_FORMAT || env.version !== 1 || !env.kdf || !env.cipher || typeof env.data !== "string" ||
      !Number.isInteger(iterations) || iterations < DRIVE_CONFIG.MIN_ITERATIONS || iterations > DRIVE_CONFIG.MAX_ITERATIONS) {
    throw new DriveError("bad_file");
  }
  const key = await deriveBackupKey(passphrase || "", b64ToBytes(env.kdf.salt), iterations);
  try {
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64ToBytes(env.cipher.iv) }, key, b64ToBytes(env.data));
    return new TextDecoder().decode(plain);
  } catch (_) {
    throw new DriveError("wrong_passphrase");
  }
}

// Shared with sidepanel.js explicitly (const/class declarations are not always visible across scripts).
if (typeof window !== "undefined") {
  window.DRIVE_CONFIG = DRIVE_CONFIG;
  window.DriveError = DriveError;
}
