// ThreadVault v1.8.8 — Google Drive access (drive.file scope: the app only sees files it created).
// Loaded by sidepanel.html before sidepanel.js.

const DRIVE_CONFIG = {
  FOLDER_NAME: "ThreadVault",
  BACKUP_PREFIX: "ThreadVault-backup-",
  API: "https://www.googleapis.com/drive/v3",
  UPLOAD_API: "https://www.googleapis.com/upload/drive/v3",
  MULTIPART_MAX_BYTES: 4.5 * 1024 * 1024, // Use resumable upload above 4.5 MB (Drive multipart cap is 5 MB)
  PBKDF2_ITERATIONS: 250000,
  MIN_ITERATIONS: 100000,
  MAX_ITERATIONS: 2000000,
  MIN_PASSPHRASE: 8,
  KEEP_BACKUPS: 10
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

// Finds the ThreadVault folder or creates it. The id is cached for the session.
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

async function uploadResumableToFolder(folderId, name, mimeType, payloadBlob) {
  const initResp = await driveRequest(`${DRIVE_CONFIG.UPLOAD_API}/files?uploadType=resumable&fields=id,name`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
      "X-Upload-Content-Type": mimeType,
      "X-Upload-Content-Length": String(payloadBlob.size)
    },
    body: JSON.stringify({ name, parents: [folderId], mimeType })
  });
  const uploadUrl = initResp.headers.get("Location");
  if (!uploadUrl) throw new DriveError("http", 500);
  const putResp = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": mimeType },
    body: payloadBlob
  });
  if (!putResp.ok) throw new DriveError("http", putResp.status);
  return putResp.json();
}

// Upload into the ThreadVault folder (multipart <= 4.5 MB, resumable above 4.5 MB; auto-recovers if cached folder was deleted).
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

// Keeps the newest KEEP_BACKUPS backups in the ThreadVault folder and deletes the rest.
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
