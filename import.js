// AI Chat Box — import ChatGPT and Claude exports.
// Accepts conversations.json or the .zip the service emails. Parsing is local; nothing is uploaded.

const IMPORT_LIMITS = { MAX_ZIP_BYTES: 300 * 1024 * 1024, MAX_UNCOMPRESSED: 800 * 1024 * 1024 };

class ImportError extends Error {
  constructor(code) { super(code); this.code = code; }
}

function importMsFromSeconds(s) {
  return typeof s === "number" && s > 0 ? Math.round(s * 1000) : 0;
}
function importMsFromIso(s) {
  const ms = typeof s === "string" ? Date.parse(s) : NaN;
  return Number.isFinite(ms) ? ms : 0;
}

function importDetectFormat(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  const first = arr[0];
  if (first && first.mapping && typeof first.mapping === "object") return "chatgpt";
  if (first && Array.isArray(first.chat_messages)) return "claude";
  return null;
}

// Branch the user last saw: walk from current_node (or the newest leaf) back to the root.
function importChatGPTActivePath(map, conv) {
  let leaf = conv.current_node && map[conv.current_node] ? conv.current_node : null;
  if (!leaf) {
    const parents = new Set(Object.values(map).map((n) => n && n.parent).filter(Boolean));
    let best = null;
    for (const [id, node] of Object.entries(map)) {
      if (!node || parents.has(id)) continue;
      const ct = node.message && node.message.create_time ? node.message.create_time : 0;
      if (!best || ct > best.ct) best = { id, ct };
    }
    leaf = best ? best.id : null;
  }
  const path = [];
  const seen = new Set();
  for (let id = leaf; id && map[id] && !seen.has(id); id = map[id].parent) {
    seen.add(id);
    path.push(map[id]);
  }
  return path.reverse();
}

function importChatGPT(arr) {
  const chats = [];
  let empty = 0;
  for (const conv of arr) {
    const map = conv && conv.mapping;
    const id = conv && (conv.id || conv.conversation_id);
    if (!map || !id) { empty++; continue; }
    const messages = [];
    for (const node of importChatGPTActivePath(map, conv)) {
      const msg = node && node.message;
      if (!msg || !msg.author) continue;
      const role = msg.author.role;
      if (role !== "user" && role !== "assistant") continue; // skip system, tool and hidden turns
      const parts = msg.content && Array.isArray(msg.content.parts) ? msg.content.parts : [];
      const text = parts.filter((p) => typeof p === "string").join("\n\n").trim(); // images and other objects are not text
      if (text) messages.push({ role: role === "user" ? "User" : "Assistant", content: text });
    }
    if (messages.length === 0) { empty++; continue; }
    chats.push({
      id: `chatgpt:${id}`,
      platform: "chatgpt",
      url: `https://chatgpt.com/c/${encodeURIComponent(id)}`,
      title: String(conv.title || "").trim() || "Untitled Chat",
      folderId: null,
      pinned: false,
      messages,
      assets: [],
      createdAt: importMsFromSeconds(conv.create_time),
      updatedAt: importMsFromSeconds(conv.update_time || conv.create_time)
    });
  }
  return { chats, empty };
}

function importClaude(arr) {
  const chats = [];
  let empty = 0;
  for (const conv of arr) {
    if (!conv || !conv.uuid || !Array.isArray(conv.chat_messages)) { empty++; continue; }
    const messages = [];
    for (const m of conv.chat_messages) {
      const role = m && m.sender === "human" ? "User" : m && m.sender === "assistant" ? "Assistant" : null;
      if (!role) continue;
      let text = typeof m.text === "string" ? m.text.trim() : "";
      if (!text && Array.isArray(m.content)) {
        text = m.content.filter((b) => b && b.type === "text" && typeof b.text === "string").map((b) => b.text).join("\n\n").trim();
      }
      if (text) messages.push({ role, content: text });
    }
    if (messages.length === 0) { empty++; continue; }
    chats.push({
      id: `claude:${conv.uuid}`,
      platform: "claude",
      url: `https://claude.ai/chat/${encodeURIComponent(conv.uuid)}`,
      title: String(conv.name || "").trim() || "Untitled Chat",
      folderId: null,
      pinned: false,
      messages,
      assets: [],
      createdAt: importMsFromIso(conv.created_at),
      updatedAt: importMsFromIso(conv.updated_at || conv.created_at)
    });
  }
  return { chats, empty };
}

// Parses one or more conversations.json texts (newer ChatGPT exports split them into several files).
function importParseTexts(texts) {
  let format = null;
  const chats = [];
  let empty = 0;
  for (const text of texts) {
    let arr;
    try { arr = JSON.parse(text); } catch (_) { throw new ImportError("bad_json"); }
    const fmt = importDetectFormat(arr);
    if (!fmt) continue;
    if (format && format !== fmt) throw new ImportError("mixed_formats");
    format = fmt;
    const r = fmt === "chatgpt" ? importChatGPT(arr) : importClaude(arr);
    chats.push(...r.chats);
    empty += r.empty;
  }
  if (!format) throw new ImportError("unknown_format");
  if (chats.length === 0) throw new ImportError("no_conversations");
  return { format, chats, empty };
}

// Inflates while counting output, so a lying size header cannot exhaust memory.
async function importInflateCapped(data, maxBytes) {
  const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  const reader = stream.getReader();
  const chunks = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      throw new ImportError("too_large");
    }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) { out.set(c, offset); offset += c.byteLength; }
  return out;
}

// Minimal ZIP reader for the export archive. Only JSON entries are read; sizes are capped.
async function importReadZipJson(buffer) {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);
  let eocd = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
    if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new ImportError("bad_zip");
  const count = view.getUint16(eocd + 10, true);
  let p = view.getUint32(eocd + 16, true);
  const entries = [];
  let total = 0;
  const decoder = new TextDecoder("utf-8");
  for (let n = 0; n < count; n++) {
    if (view.getUint32(p, true) !== 0x02014b50) throw new ImportError("bad_zip");
    const method = view.getUint16(p + 10, true);
    const compSize = view.getUint32(p + 20, true);
    const uncompSize = view.getUint32(p + 24, true);
    const nameLen = view.getUint16(p + 28, true);
    const extraLen = view.getUint16(p + 30, true);
    const commentLen = view.getUint16(p + 32, true);
    const localOffset = view.getUint32(p + 42, true);
    const name = decoder.decode(bytes.subarray(p + 46, p + 46 + nameLen));
    p += 46 + nameLen + extraLen + commentLen;
    const base = name.split("/").pop();
    if (name.includes("..") || !/^conversations(-\d+)?\.json$/i.test(base)) continue;
    if (uncompSize > IMPORT_LIMITS.MAX_UNCOMPRESSED) throw new ImportError("too_large");
    total += uncompSize;
    if (total > IMPORT_LIMITS.MAX_UNCOMPRESSED) throw new ImportError("too_large");
    if (view.getUint32(localOffset, true) !== 0x04034b50) throw new ImportError("bad_zip");
    const dataStart = localOffset + 30 + view.getUint16(localOffset + 26, true) + view.getUint16(localOffset + 28, true);
    const data = bytes.subarray(dataStart, dataStart + compSize);
    let out;
    if (method === 0) out = data;
    else if (method === 8) {
      out = await importInflateCapped(data, IMPORT_LIMITS.MAX_UNCOMPRESSED);
    } else throw new ImportError("bad_zip");
    entries.push(decoder.decode(out));
  }
  return entries;
}

// Entry point used by the side panel: accepts a File/Blob named .zip or .json.
async function importReadExportFile(file) {
  if (file.size > IMPORT_LIMITS.MAX_ZIP_BYTES) throw new ImportError("too_large");
  const name = (file.name || "").toLowerCase();
  if (name.endsWith(".zip")) {
    return importParseTexts(await importReadZipJson(await file.arrayBuffer()));
  }
  return importParseTexts([await file.text()]);
}

if (typeof window !== "undefined") {
  window.importParseTexts = importParseTexts;
  window.importReadExportFile = importReadExportFile;
  window.ImportError = ImportError;
}
