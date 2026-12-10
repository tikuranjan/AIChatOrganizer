// AI Chat Organizer v1.3.9 — Side Panel Controller (14 Languages + 2-Day Trial & Subscription)

const state = {
  folders: [],
  chats: {},
  prompts: [],
  billing: {},
  settings: {},
  lang: detectDefaultLocale(),
  selectedFolder: "all",
  selectedPlatform: "all",
  chatQuery: "",
  promptQuery: "",
  activeVariablePrompt: null,
  activeViewerChat: null
};

function t(key, vars) {
  return acoT(state.lang, key, vars);
}

function showStatus(msg, duration = 2600) {
  const bar = document.getElementById("status-bar");
  bar.textContent = msg;
  bar.classList.add("visible");
  clearTimeout(window.__ACO_STATUS_TIMER__);
  window.__ACO_STATUS_TIMER__ = setTimeout(() => bar.classList.remove("visible"), duration);
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const KNOWN_PLATFORMS = ["chatgpt", "claude", "gemini"];
function safePlatform(p) {
  return KNOWN_PLATFORMS.includes(p) ? p : "unknown";
}
function isHexColor(v) {
  return typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);
}
function escapeRegex(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Validates a backup file before anything is written. Unknown fields are dropped.
function sanitizeImportedChat(key, c) {
  if (!c || typeof c !== "object" || !Array.isArray(c.messages)) return null;
  const messages = c.messages
    .filter((m) => m && typeof m.content === "string")
    .map((m) => ({
      role: m.role === "User" ? "User" : "Assistant",
      content: m.content.slice(0, 500000)
    }));
  if (messages.length === 0) return null;
  const url = typeof c.url === "string" && /^https?:\/\//i.test(c.url) ? c.url.slice(0, 2000) : "";
  const assets = Array.isArray(c.assets)
    ? c.assets
        .filter((a) => a && typeof a.url === "string" && /^(https?:|data:)/i.test(a.url))
        .map((a) => ({
          kind: a.kind === "attachment" ? "attachment" : "media",
          mediaType: String(a.mediaType || "file").slice(0, 20),
          url: a.url,
          filename: String(a.filename || "file.bin").slice(0, 120),
          messageIndex: Number.isInteger(a.messageIndex) ? a.messageIndex : 0
        }))
    : [];
  return {
    id: String(key).slice(0, 300),
    platform: safePlatform(c.platform),
    url,
    title: typeof c.title === "string" ? c.title.slice(0, 300) : "Untitled Chat",
    folderId: typeof c.folderId === "string" ? c.folderId.slice(0, 200) : null,
    pinned: Boolean(c.pinned),
    messages,
    assets,
    createdAt: Number(c.createdAt) || Date.now(),
    updatedAt: Number(c.updatedAt) || 0
  };
}

function sanitizeImport(parsed) {
  if (!parsed || typeof parsed !== "object") return null;
  let skipped = 0;
  const folders = [];
  (Array.isArray(parsed.folders) ? parsed.folders : []).forEach((f) => {
    if (f && typeof f.id === "string" && typeof f.name === "string" && f.id && f.name) {
      folders.push({
        id: f.id.slice(0, 200),
        name: f.name.slice(0, 100),
        color: isHexColor(f.color) ? f.color : "#4f46e5"
      });
    } else {
      skipped++;
    }
  });
  const chats = {};
  if (parsed.chats && typeof parsed.chats === "object" && !Array.isArray(parsed.chats)) {
    Object.entries(parsed.chats).forEach(([key, c]) => {
      const clean = sanitizeImportedChat(key, c);
      if (clean) chats[clean.id] = clean;
      else skipped++;
    });
  }
  const prompts = [];
  (Array.isArray(parsed.prompts) ? parsed.prompts : []).forEach((p) => {
    if (p && typeof p.id === "string" && typeof p.title === "string" && typeof p.content === "string" && p.title && p.content) {
      prompts.push({
        id: p.id.slice(0, 200),
        title: p.title.slice(0, 200),
        category: typeof p.category === "string" ? p.category.slice(0, 100) : "",
        content: p.content.slice(0, 20000)
      });
    } else {
      skipped++;
    }
  });
  return { folders, chats, prompts, skipped };
}

function sanitizeFilename(name = "chat") {
  // \p{L}/\p{N} keep non-Latin letters (Chinese, Arabic, Cyrillic, ...) in filenames.
  return String(name).replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/\s+/g, "_").slice(0, 60) || "ai_chat";
}

// Cached per chat, so each search keystroke does not rebuild every chat's text.
const plainTextCache = new Map();
function getChatPlainText(chat) {
  const msgs = chat.messages || [];
  const cached = plainTextCache.get(chat.id);
  if (cached && cached.updatedAt === chat.updatedAt && cached.n === msgs.length) return cached.text;
  const text = msgs.map((m) => `${m.role}: ${m.content}`).join("\n\n");
  plainTextCache.set(chat.id, { updatedAt: chat.updatedAt, n: msgs.length, text });
  return text;
}

function downloadBlobFile(content, filename, mime = "text/markdown;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function populateLanguageSelect() {
  const sel = document.getElementById("lang-select");
  sel.innerHTML = Object.entries(ACO_TRANSLATIONS)
    .map(([code, data]) => `<option value="${code}">${escapeHtml(data.langName)}</option>`)
    .join("");
  sel.value = state.lang;
}

function applyTranslations() {
  const dict = ACO_TRANSLATIONS[state.lang] || ACO_TRANSLATIONS.en;
  document.documentElement.lang = state.lang.replace("_", "-");
  document.documentElement.dir = dict.dir || "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const val = t(el.getAttribute("data-i18n-aria"));
    el.setAttribute("aria-label", val);
    if (el.id === "btn-open-help") el.setAttribute("title", val);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
  });

  if (typeof acoRenderHelpAccordion === "function") {
    acoRenderHelpAccordion(document.getElementById("help-accordion"), state.lang);
  }
}

function renderBillingState() {
  const status = computeLicenseStatus(state.billing);
  const banner = document.getElementById("billing-banner");
  const bannerText = document.getElementById("billing-banner-text");
  const paywall = document.getElementById("paywall-screen");
  const workspace = document.getElementById("main-workspace");
  const syncBtn = document.getElementById("btn-sync-active");
  const proPill = document.getElementById("pro-pill");
  const planSummary = document.getElementById("plan-status-summary");

  if (status.state === "pro") {
    proPill.hidden = false;
    proPill.textContent = t("proBadge");
    banner.hidden = true;
    paywall.hidden = true;
    workspace.hidden = false;
    syncBtn.disabled = false;
    const monthlyTag = `${t("priceMonthly")} ${t("perMonth")}`;
    const yearlyTag = `${t("priceYearly")} ${t("perYear")}`;
    const planLabel = status.plan === "monthly" ? `${t("planMonthly")} (${monthlyTag})` : `${t("planYearly")} (${yearlyTag})`;
    planSummary.textContent = t("planActive", { plan: planLabel });
  } else if (status.state === "trial") {
    proPill.hidden = true;
    banner.hidden = false;
    banner.classList.remove("expired");
    const rem = formatRemainingTime(status.remainingMs, state.lang);
    bannerText.textContent = t("trialBanner", { time: rem });
    paywall.hidden = true;
    workspace.hidden = false;
    syncBtn.disabled = false;
    planSummary.textContent = `${t("trialBanner", { time: rem })} · ${t("priceMonthly")}${t("perMonth")} ${t("orWord")} ${t("priceYearly")}${t("perYear")}`;
  } else {
    proPill.hidden = true;
    banner.hidden = false;
    banner.classList.add("expired");
    bannerText.textContent = t("trialExpiredBanner");
    paywall.hidden = false;
    workspace.hidden = true;
    syncBtn.disabled = true;
    planSummary.textContent = t("trialExpiredBanner");
  }
}

function openCheckout(planId) {
  const plan = ACO_BILLING_CONFIG.PLANS[planId];
  // Refuse placeholder URLs instead of sending users to a dead page.
  if (!plan || !plan.checkoutUrl || /example\.com/.test(plan.checkoutUrl)) {
    return showStatus(t("statusNotConfigured"));
  }
  chrome.tabs.create({ url: plan.checkoutUrl });
}

async function handleActivateKey(inputId, errorId, closeModalId = null) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errorId);
  errEl.textContent = "";
  const res = await verifyAndActivateLicenseKey(input.value);
  if (!res.ok) {
    errEl.textContent = res.errorKey ? t(res.errorKey) : res.error;
    return;
  }
  state.billing = res.billing;
  input.value = "";
  if (closeModalId) document.getElementById(closeModalId).close();
  renderBillingState();
  showStatus(t("statusLicenseActivated"));
}

async function loadState() {
  const data = await chrome.storage.local.get(["folders", "chats", "prompts", "billing", "settings"]);
  state.folders = data.folders || [];
  state.chats = data.chats || {};
  state.prompts = data.prompts || [];
  state.settings = data.settings || {};
  document.getElementById("sort-select").value = getSortMode();

  if (!data.billing || !data.billing.trialStartAt) {
    state.billing = { trialStartAt: Date.now(), isPro: false, plan: null, licenseKey: null, expiresAt: null };
    await chrome.storage.local.set({ billing: state.billing });
  } else {
    state.billing = data.billing;
  }

  if (state.settings.language && ACO_TRANSLATIONS[state.settings.language]) {
    state.lang = state.settings.language;
  } else {
    state.lang = detectDefaultLocale();
  }

  populateLanguageSelect();
  applyTranslations();
  renderBillingState();
  renderAll();
}

async function saveState(keys) {
  const payload = {};
  keys.forEach((k) => (payload[k] = state[k]));
  await chrome.storage.local.set(payload);
}

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function captureActiveTabChat() {
  const tab = await getActiveTab();
  if (!tab || !tab.id) throw new Error(t("noActiveTab"));
  return new Promise((resolve, reject) => {
    chrome.tabs.sendMessage(tab.id, { type: "CAPTURE_ACTIVE_CHAT" }, (res) => {
      if (chrome.runtime.lastError) {
        reject(new Error(t("openSupportedTab")));
        return;
      }
      if (!res || !res.ok) {
        reject(new Error(t("cannotReadPage")));
        return;
      }
      resolve(res.data);
    });
  });
}

function chatToMarkdown(chat) {
  const dateStr = new Date(chat.updatedAt || Date.now()).toISOString();
  const lines = [
    `# ${chat.title || "Untitled Chat"}`,
    "",
    `- **Platform:** ${(chat.platform || "unknown").toUpperCase()}`,
    `- **URL:** ${chat.url || "N/A"}`,
    `- **Exported:** ${dateStr}`,
    "",
    "---",
    ""
  ];
  (chat.messages || []).forEach((m) => {
    lines.push(`## ${m.role}`, "", m.content, "");
  });
  return lines.join("\n");
}

function exportChatAsMarkdown(chat) {
  const md = chatToMarkdown(chat);
  const filename = `${sanitizeFilename(chat.title)}_${chat.platform}.md`;
  downloadBlobFile(md, filename, "text/markdown;charset=utf-8");
  showStatus(t("exportedFile", { name: filename }));
}

function renderInlineMd(escaped) {
  return escaped
    .replace(/``([^`]+(?:`[^`]+)*?)``/g, "<code>$1</code>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    // Images are not rendered inline (signed/blob URLs expire or cannot load offline). Show a placeholder.
    .replace(/!\[([^\]]*)\]\(([^)]*)\)/g, '<span class="img-ref">[image: $1]</span>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}

// Block-level Markdown: headings, lists, tables, blockquotes, paragraphs.
// Input is raw Markdown text; every piece of text is escaped before it becomes HTML.
function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/(^|[^\\])\|\s*$/, "$1")
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, "|"));
}

function renderBlocks(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let i = 0;
  const inline = (s) => renderInlineMd(escapeHtml(s));

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") { i++; continue; }

    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const lvl = h[1].length + 1;
      out.push(`<h${lvl}>${inline(h[2])}</h${lvl}>`);
      i++;
      continue;
    }

    // Table: header row, separator row (|---|---|), then body rows
    if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)+\|?\s*$/.test(lines[i + 1])) {
      const head = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const cell = (tag, c) => `<${tag}>${inline(c)}</${tag}>`;
      out.push(
        `<div class="table-wrap"><table><thead><tr>${head.map((c) => cell("th", c)).join("")}</tr></thead><tbody>` +
          rows.map((r) => `<tr>${r.map((c) => cell("td", c)).join("")}</tr>`).join("") +
          `</tbody></table></div>`
      );
      continue;
    }

    // Lists (bulleted or numbered). Consecutive items form one list.
    const bullet = /^\s*[-*+]\s+(.*)$/;
    const numbered = /^\s*\d+[.)]\s+(.*)$/;
    if (bullet.test(line) || numbered.test(line)) {
      const ordered = numbered.test(line);
      const re = ordered ? numbered : bullet;
      const items = [];
      while (i < lines.length && re.test(lines[i])) {
        items.push(`<li>${inline(lines[i].match(re)[1])}</li>`);
        i++;
      }
      out.push(ordered ? `<ol>${items.join("")}</ol>` : `<ul>${items.join("")}</ul>`);
      continue;
    }

    if (/^\s*>/.test(line)) {
      const quoted = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        quoted.push(inline(lines[i].replace(/^\s*>\s?/, "")));
        i++;
      }
      out.push(`<blockquote>${quoted.join("<br>")}</blockquote>`);
      continue;
    }

    if (/^\s*(---|\*\*\*|___)\s*$/.test(line)) {
      out.push("<hr>");
      i++;
      continue;
    }

    // Paragraph: run of ordinary lines
    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^#{1,4}\s+/.test(lines[i]) &&
      !/^\s*\|/.test(lines[i]) &&
      !bullet.test(lines[i]) &&
      !numbered.test(lines[i]) &&
      !/^\s*>/.test(lines[i]) &&
      !/^\s*(---|\*\*\*|___)\s*$/.test(lines[i])
    ) {
      para.push(inline(lines[i]));
      i++;
    }
    if (para.length === 0) { para.push(inline(lines[i])); i++; }
    out.push(`<p>${para.join("<br>")}</p>`);
  }
  return out.join("\n");
}

function renderMessageHtml(text = "") {
  const parts = text.split(/```([a-zA-Z0-9_+-]*)\n([\s\S]*?)```/g);
  let html = "";
  for (let i = 0; i < parts.length; i++) {
    if (i % 3 === 0) {
      html += renderBlocks(parts[i]);
    } else if (i % 3 === 2) {
      const lang = escapeHtml(parts[i - 1] || "");
      html += `<pre><code class="lang-${lang}">${escapeHtml(parts[i])}</code></pre>`;
    }
  }
  return html;
}

function exportChatAsPDF(chat) {
  const win = window.open("", "_blank");
  if (!win) {
    showStatus(t("popupBlocked"));
    return;
  }
  const messagesHtml = (chat.messages || [])
    .map(
      (m) => `
      <div class="msg ${m.role.toLowerCase()}">
        <div class="role">${escapeHtml(m.role)}</div>
        <div class="body">${renderMessageHtml(m.content)}</div>
      </div>`
    )
    .join("");

  win.document.write(`<!DOCTYPE html>
<html dir="${(ACO_TRANSLATIONS[state.lang] || ACO_TRANSLATIONS.en).dir || "ltr"}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(chat.title || "AI Chat Export")}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; max-width: 820px; margin: 28px auto; padding: 0 20px; line-height: 1.55; }
    header { border-bottom: 2px solid #e2e8f0; padding-bottom: 12px; margin-bottom: 20px; }
    h1 { margin: 0 0 6px; font-size: 22px; }
    h2, h3, h4, h5 { margin: 10px 0 4px; break-after: avoid; }
    .meta { color: #475569; font-size: 12px; }
    .msg { margin-bottom: 16px; padding: 12px 14px; border-radius: 8px; }
    .msg.user { background: #f1f5f9; border-inline-start: 4px solid #4f46e5; }
    .msg.assistant { background: #ffffff; border: 1px solid #e2e8f0; }
    .role { font-size: 11px; font-weight: 700; text-transform: uppercase; color: #4f46e5; margin-bottom: 6px; break-after: avoid; }
    .body { font-size: 13.5px; word-break: break-word; }
    code { background: #e2e8f0; padding: 1px 4px; border-radius: 4px; font-size: 12px; }
    pre { background: #0f172a; color: #f8fafc; padding: 10px 12px; border-radius: 6px; overflow-x: auto; white-space: pre-wrap; font-size: 12px; break-inside: avoid; direction: ltr; text-align: left; }
    pre code { background: transparent; padding: 0; color: inherit; }
    @media print { body { margin: 0; max-width: none; } }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(chat.title || "Untitled Chat")}</h1>
    <div class="meta">Platform: ${escapeHtml((chat.platform || "unknown").toUpperCase())} &nbsp;|&nbsp; Exported: ${new Date().toLocaleString()}</div>
  </header>
  ${messagesHtml}
</body>
</html>`);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 300);
}


// ---------- ZIP Export (Chat MD + HTML + Metadata + All Media & AI-Generated Files/ZIPs) ----------
function base64ToUint8Array(b64) {
  const binary = atob(b64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function makeUniquePath(usedSet, folder, rawName) {
  const safe = (rawName || "file.bin").replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
  let candidate = `${folder}/${safe}`;
  if (!usedSet.has(candidate)) {
    usedSet.add(candidate);
    return candidate;
  }
  const dot = safe.lastIndexOf(".");
  const base = dot !== -1 ? safe.slice(0, dot) : safe;
  const ext = dot !== -1 ? safe.slice(dot) : "";
  let i = 2;
  while (usedSet.has(`${folder}/${base}_${i}${ext}`)) i++;
  candidate = `${folder}/${base}_${i}${ext}`;
  usedSet.add(candidate);
  return candidate;
}

// Pick the tab whose origin matches the chat, so media is fetched with that site's session.
async function findTabForChat(chatUrl) {
  let origin = "";
  try {
    origin = new URL(chatUrl).origin;
  } catch (_) {}
  if (!origin) return getActiveTab();
  const tabs = await chrome.tabs.query({ url: `${origin}/*` });
  if (tabs.length === 0) return null;
  return tabs.find((tb) => tb.active) || tabs[0];
}

async function fetchAssetsForZip(assets = [], chatUrl = "") {
  if (!assets || assets.length === 0) return [];
  // Prefer the tab on the chat's own site (handles blob: and authenticated session URLs)
  try {
    const tab = await findTabForChat(chatUrl);
    if (tab && tab.id) {
      const fromPage = await new Promise((resolve) => {
        chrome.tabs.sendMessage(tab.id, { type: "FETCH_MEDIA_ASSETS", payload: { assets } }, (res) => {
          if (chrome.runtime.lastError || !res || !res.ok) resolve(null);
          else resolve(res.assets);
        });
      });
      if (fromPage) return fromPage;
    }
  } catch (_) {}

  // Fallback: fetch directly from side panel (works for public URLs & data: URLs)
  const out = [];
  for (const asset of assets) {
    try {
      const resp = await fetch(asset.url);
      if (!resp.ok) throw new Error("fetch failed");
      const buf = await resp.arrayBuffer();
      const bytes = new Uint8Array(buf);
      let binary = "";
      const chunk = 0x8000;
      for (let i = 0; i < bytes.length; i += chunk) {
        binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
      }
      out.push({ ...asset, ok: true, base64: btoa(binary), mime: resp.headers.get("content-type") || "" });
    } catch (_) {
      out.push({ ...asset, ok: false, base64: null, mime: "" });
    }
  }
  return out;
}

async function exportChatAsZip(chat) {
  showStatus(t("exportingZip"), 6000);
  const zip = new MiniZipWriter();
  const usedPaths = new Set();
  const urlToLocalPath = new Map();
  const manifestAssets = [];

  const fetchedAssets = await fetchAssetsForZip(chat.assets || [], chat.url);
  let bundledCount = 0;

  for (const item of fetchedAssets) {
    if (item.ok && item.base64) {
      const folder = item.kind === "attachment" ? "attachments" : "media";
      const localPath = makeUniquePath(usedPaths, folder, item.filename);
      zip.addBytes(localPath, base64ToUint8Array(item.base64));
      urlToLocalPath.set(item.url, localPath);
      bundledCount += 1;
      manifestAssets.push({
        kind: item.kind,
        mediaType: item.mediaType,
        localPath,
        sourceUrl: item.url,
        messageIndex: item.messageIndex
      });
    } else {
      manifestAssets.push({
        kind: item.kind,
        mediaType: item.mediaType,
        localPath: null,
        sourceUrl: item.url,
        messageIndex: item.messageIndex,
        note: "Could not fetch binary (CORS or expired session); open live chat tab to bundle."
      });
    }
  }

  // Rewrite remote URLs in Markdown & HTML to relative local paths inside the ZIP
  let md = chatToMarkdown(chat);
  for (const [remoteUrl, localPath] of urlToLocalPath.entries()) {
    md = md.split(remoteUrl).join(localPath);
  }

  if (manifestAssets.length > 0) {
    md += "\n---\n\n## Bundled Media & Attachments\n\n";
    manifestAssets.forEach((a) => {
      if (a.localPath) md += `- [${a.localPath}](${a.localPath}) (${a.mediaType})\n`;
      else md += `- ${a.sourceUrl} (${a.mediaType} — remote link)\n`;
    });
  }

  const htmlMessages = (chat.messages || [])
    .map((m, idx) => {
      let body = renderMessageHtml(m.content);
      for (const [remoteUrl, localPath] of urlToLocalPath.entries()) {
        body = body.split(escapeHtml(remoteUrl)).join(escapeHtml(localPath));
      }
      const turnFiles = manifestAssets.filter((a) => a.messageIndex === idx && a.localPath);
      const extras = turnFiles
        .map((a) => {
          if (a.mediaType === "image" || a.mediaType === "svg") {
            return `<div class="media"><img src="${escapeHtml(a.localPath)}" alt="${escapeHtml(a.localPath)}" /></div>`;
          }
          if (a.mediaType === "audio") {
            return `<div class="media"><audio controls src="${escapeHtml(a.localPath)}"></audio></div>`;
          }
          if (a.mediaType === "video") {
            return `<div class="media"><video controls src="${escapeHtml(a.localPath)}" style="max-width:100%"></video></div>`;
          }
          return `<div class="media"><a href="${escapeHtml(a.localPath)}" download>Download: ${escapeHtml(a.localPath)}</a></div>`;
        })
        .join("");

      return `<div class="msg ${m.role.toLowerCase()}"><div class="role">${escapeHtml(m.role)}</div><div class="body">${body}${extras}</div></div>`;
    })
    .join("");

  const standaloneHtml = `<!DOCTYPE html>
<html dir="${(ACO_TRANSLATIONS[state.lang] || ACO_TRANSLATIONS.en).dir || "ltr"}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(chat.title || "AI Chat Archive")}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; max-width: 860px; margin: 28px auto; padding: 0 20px; color: #0f172a; line-height: 1.55; }
    header { border-bottom: 2px solid #e2e8f0; padding-bottom: 12px; margin-bottom: 20px; }
    .msg { margin-bottom: 16px; padding: 12px 14px; border-radius: 8px; }
    .msg.user { background: #f1f5f9; border-inline-start: 4px solid #4f46e5; }
    .msg.assistant { background: #ffffff; border: 1px solid #e2e8f0; }
    .role { font-size: 11px; font-weight: 700; text-transform: uppercase; color: #4f46e5; margin-bottom: 6px; }
    pre { background: #0f172a; color: #f8fafc; padding: 10px 12px; border-radius: 6px; overflow-x: auto; }
    .media { margin-top: 10px; }
    .media img { max-width: 100%; border-radius: 8px; border: 1px solid #cbd5e1; }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(chat.title || "Untitled Chat")}</h1>
    <div>Platform: ${escapeHtml((chat.platform || "unknown").toUpperCase())} | Exported: ${new Date().toLocaleString()}</div>
  </header>
  ${htmlMessages}
</body>
</html>`;

  zip.addText("chat.md", md);
  zip.addText("chat.html", standaloneHtml);
  zip.addText(
    "metadata.json",
    JSON.stringify(
      {
        title: chat.title,
        platform: chat.platform,
        url: chat.url,
        exportedAt: new Date().toISOString(),
        messageCount: (chat.messages || []).length,
        bundledMediaAndFiles: bundledCount,
        assets: manifestAssets
      },
      null,
      2
    )
  );

  const blob = zip.toBlob();
  const filename = `${sanitizeFilename(chat.title)}_${chat.platform}_bundle.zip`;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  showStatus(t("bundledNote", { name: filename, count: bundledCount }));
}

function parseSearchQuery(raw) {
  const tokens = raw.trim().split(/\s+/).filter(Boolean);
  let platformFilter = null;
  let folderFilter = null;
  const words = [];
  tokens.forEach((tok) => {
    const lower = tok.toLowerCase();
    if (lower.startsWith("platform:")) platformFilter = lower.slice("platform:".length);
    else if (lower.startsWith("in:")) folderFilter = lower.slice("in:".length);
    else words.push(lower);
  });
  return { platformFilter, folderFilter, words };
}

function getFilteredChats() {
  const parsed = parseSearchQuery(state.chatQuery);
  const folderNameById = Object.fromEntries(state.folders.map((f) => [f.id, acoLocalizeFolderName(f, state.lang).toLowerCase()]));

  return Object.values(state.chats)
    .filter((c) => {
      if (state.selectedPlatform !== "all" && c.platform !== state.selectedPlatform) return false;
      if (parsed.platformFilter && c.platform !== parsed.platformFilter) return false;
      if (state.selectedFolder === "unsorted" && c.folderId) return false;
      if (state.selectedFolder !== "all" && state.selectedFolder !== "unsorted" && c.folderId !== state.selectedFolder) return false;
      if (parsed.folderFilter) {
        const fname = c.folderId ? folderNameById[c.folderId] || "" : "unsorted";
        if (!fname.includes(parsed.folderFilter)) return false;
      }
      if (parsed.words.length > 0) {
        const haystack = `${c.title || ""}\n${getChatPlainText(c)}`.toLowerCase();
        return parsed.words.every((w) => haystack.includes(w));
      }
      return true;
    })
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || chatComparator(getSortMode())(a, b));
}

const CHAT_SORTERS = {
  updated: (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0),
  oldest: (a, b) => (a.updatedAt || 0) - (b.updatedAt || 0),
  title: (a, b) => String(a.title || "").localeCompare(String(b.title || ""), undefined, { sensitivity: "base" }),
  messages: (a, b) => (b.messages || []).length - (a.messages || []).length
};
function getSortMode() {
  const mode = state.settings && state.settings.sortBy;
  return CHAT_SORTERS[mode] ? mode : "updated";
}
function chatComparator(mode) {
  return CHAT_SORTERS[mode] || CHAT_SORTERS.updated;
}


// Highlights matches by splitting the RAW text and escaping each piece,
// so search terms like "lt" or "amp" can never corrupt HTML entities.
function highlightText(text, words) {
  const pattern = (words || []).filter(Boolean).map(escapeRegex).join("|");
  if (!pattern) return escapeHtml(text);
  const re = new RegExp(`(${pattern})`, "gi");
  let out = "";
  let last = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m[0].length === 0) {
      re.lastIndex++;
      continue;
    }
    out += escapeHtml(text.slice(last, m.index)) + "<mark>" + escapeHtml(m[0]) + "</mark>";
    last = m.index + m[0].length;
  }
  return out + escapeHtml(text.slice(last));
}

function getHighlightedSnippet(chat, words) {
  const text = getChatPlainText(chat);
  let start = 0;
  const pattern = (words || []).filter(Boolean).map(escapeRegex).join("|");
  if (pattern) {
    const first = new RegExp(pattern, "i").exec(text);
    if (first) start = Math.max(0, first.index - 45);
  }
  const end = Math.min(text.length, start + 170);
  return (start > 0 ? "..." : "") + highlightText(text.slice(start, end), words) + (end < text.length ? "..." : "");
}

function openChatViewer(chat) {
  state.activeViewerChat = chat;
  document.getElementById("viewer-title").textContent = chat.title || t("untitledChat");
  document.getElementById("viewer-meta").textContent = `${(chat.platform || "").toUpperCase()} · ${(chat.messages || []).length} msgs`;
  document.getElementById("viewer-body").innerHTML = (chat.messages || [])
    .map(
      (m) => `
      <div class="viewer-msg ${m.role.toLowerCase()}">
        <div class="viewer-role">${escapeHtml(m.role)}</div>
        <div class="viewer-content">${renderMessageHtml(m.content)}</div>
      </div>`
    )
    .join("");
  document.getElementById("modal-viewer").showModal();
}

// ---------- Undo bar (deletes apply immediately; Undo restores the saved snapshot) ----------
let undoTimer = null;
let undoAction = null;
function showUndo(message, restore) {
  undoAction = restore;
  document.getElementById("undo-text").textContent = message;
  document.getElementById("undo-bar").hidden = false;
  clearTimeout(undoTimer);
  undoTimer = setTimeout(hideUndo, 6000);
}
function hideUndo() {
  clearTimeout(undoTimer);
  undoAction = null;
  document.getElementById("undo-bar").hidden = true;
}
// Keyboard: "/" or Ctrl/Cmd+K jumps to chat search (ignored while typing elsewhere).
document.addEventListener("keydown", (e) => {
  const typing = e.target && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
  const combo = (e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K");
  if (combo || (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) {
    if (document.querySelector("dialog[open]")) return;
    e.preventDefault();
    activateTab(document.querySelector('.tab[data-tab="chats"]'));
    const search = document.getElementById("chat-search");
    search.focus();
    search.select();
  }
});

document.getElementById("btn-undo").addEventListener("click", async () => {
  const action = undoAction;
  hideUndo();
  if (action) await action();
});

function renderAll() {
  renderFolders();
  renderChats();
  renderPrompts();
  renderStats();
}

function renderFolders() {
  const container = document.getElementById("folder-chips");
  container.innerHTML = "";
  const makeChip = (id, label, rawColor, deletable = false) => {
    const color = isHexColor(rawColor) ? rawColor : null;
    const isActive = state.selectedFolder === id;
    const group = document.createElement("div");
    group.className = "chip-group" + (isActive ? " active" : "");

    const chipBtn = document.createElement("button");
    chipBtn.type = "button";
    chipBtn.className = "chip";
    chipBtn.setAttribute("aria-pressed", String(isActive));
    chipBtn.innerHTML = `${color ? `<span class="chip-dot" aria-hidden="true" style="background:${color}"></span>` : ""}<span>${escapeHtml(label)}</span>`;
    chipBtn.addEventListener("click", () => {
      state.selectedFolder = id;
      renderFolders();
      renderChats();
    });
    group.appendChild(chipBtn);

    if (deletable) {
      const del = document.createElement("button");
      del.type = "button";
      del.className = "chip-del";
      del.setAttribute("aria-label", t("ariaDeleteFolder", { name: label }));
      del.textContent = "×";
      del.addEventListener("click", async (e) => {
        e.stopPropagation();
        const idx = state.folders.findIndex((f) => f.id === id);
        const folder = { ...state.folders[idx] };
        const affected = Object.values(state.chats).filter((c) => c.folderId === id).map((c) => c.id);
        state.folders = state.folders.filter((f) => f.id !== id);
        affected.forEach((cid) => { state.chats[cid].folderId = null; });
        if (state.selectedFolder === id) state.selectedFolder = "all";
        await saveState(["folders", "chats"]);
        renderAll();
        showUndo(t("undoFolderDeleted"), async () => {
          if (!state.folders.some((f) => f.id === folder.id)) {
            state.folders.splice(Math.min(idx < 0 ? state.folders.length : idx, state.folders.length), 0, folder);
          }
          affected.forEach((cid) => {
            if (state.chats[cid] && !state.chats[cid].folderId) state.chats[cid].folderId = folder.id;
          });
          await saveState(["folders", "chats"]);
          renderAll();
        });
      });
      group.appendChild(del);
    }
    return group;
  };
  container.appendChild(makeChip("all", t("folderAll"), null));
  container.appendChild(makeChip("unsorted", t("folderUnsorted"), "#64748b"));
  state.folders.forEach((f) => container.appendChild(makeChip(f.id, acoLocalizeFolderName(f, state.lang), f.color, true)));
}

// Localized short date for card stamps, e.g. "Dec 10, 2026" (en) or "10 déc. 2026" (fr).
function formatChatDate(ms) {
  const loc = state.lang === "zh_CN" ? "zh-CN" : state.lang === "pt_BR" ? "pt-BR" : state.lang;
  try {
    return new Date(ms).toLocaleDateString(loc, { year: "numeric", month: "short", day: "numeric" });
  } catch (_) {
    return new Date(ms).toISOString().slice(0, 10);
  }
}

function renderChats() {
  const container = document.getElementById("chat-list");
  const parsed = parseSearchQuery(state.chatQuery);
  const items = getFilteredChats();

  if (items.length === 0) {
    container.innerHTML = `<div class="empty-state">${escapeHtml(t("emptyChats"))}</div>`;
    return;
  }

  container.innerHTML = "";
  items.forEach((chat) => {
    const card = document.createElement("div");
    card.className = "card";
    const folderOptions = [
      `<option value="">${escapeHtml(t("noFolder"))}</option>`,
      ...state.folders.map(
        (f) => `<option value="${escapeHtml(f.id)}" ${chat.folderId === f.id ? "selected" : ""}>${escapeHtml(f.name)}</option>`
      )
    ].join("");

    card.innerHTML = `
      <div class="card-header">
        <button type="button" class="card-title" data-action="view">${chat.pinned ? '<span aria-hidden="true">★ </span>' : ""}${escapeHtml(chat.title)}</button>
        <span class="badge badge-${safePlatform(chat.platform)}">${safePlatform(chat.platform)}</span>
      </div>
      <div class="snippet">${getHighlightedSnippet(chat, parsed.words)}</div>
      <div class="card-stamp">${escapeHtml(t("msgCount", { count: (chat.messages || []).length }))}${chat.updatedAt ? " · " + escapeHtml(formatChatDate(chat.updatedAt)) : ""}</div>
      <div class="card-meta">
        <select data-action="folder" aria-label="${escapeHtml(t("ariaFolderFor", { title: chat.title }))}">${folderOptions}</select>
        <button type="button" class="btn btn-secondary btn-xs" data-action="view">${escapeHtml(t("read"))}</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="open" aria-label="${escapeHtml(t("ariaOpenLive", { title: chat.title }))}">↗</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="pin" aria-pressed="${Boolean(chat.pinned)}">${escapeHtml(chat.pinned ? t("unpin") : t("pin"))}</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="md" aria-label="${escapeHtml(t("ariaExportMd", { title: chat.title }))}">.MD</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="pdf" aria-label="${escapeHtml(t("ariaExportPdf", { title: chat.title }))}">PDF</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="zip" aria-label="${escapeHtml(t("ariaExportZip", { title: chat.title }))}">ZIP</button>
        <button type="button" class="btn btn-danger btn-xs" data-action="delete" aria-label="${escapeHtml(t("ariaDeleteChat", { title: chat.title }))}">${escapeHtml(t("del"))}</button>
      </div>
    `;

    card.querySelectorAll('[data-action="view"]').forEach((el) => el.addEventListener("click", () => openChatViewer(chat)));
    card.querySelector('[data-action="open"]').addEventListener("click", () => { if (chat.url) chrome.tabs.create({ url: chat.url }); });
    card.querySelector('[data-action="folder"]').addEventListener("change", async (e) => {
      state.chats[chat.id].folderId = e.target.value || null;
      await saveState(["chats"]);
      renderChats();
    });
    card.querySelector('[data-action="pin"]').addEventListener("click", async () => {
      state.chats[chat.id].pinned = !state.chats[chat.id].pinned;
      await saveState(["chats"]);
      renderChats();
    });
    card.querySelector('[data-action="md"]').addEventListener("click", () => exportChatAsMarkdown(chat));
    card.querySelector('[data-action="pdf"]').addEventListener("click", () => exportChatAsPDF(chat));
    card.querySelector('[data-action="zip"]').addEventListener("click", () => exportChatAsZip(chat));
    card.querySelector('[data-action="delete"]').addEventListener("click", async () => {
      const snapshot = JSON.parse(JSON.stringify(state.chats[chat.id]));
      delete state.chats[chat.id];
      await saveState(["chats"]);
      renderAll();
      showUndo(t("undoChatDeleted"), async () => {
        if (!state.chats[snapshot.id]) state.chats[snapshot.id] = snapshot;
        await saveState(["chats"]);
        renderAll();
      });
    });
    container.appendChild(card);
  });
}

function extractVariables(template) {
  const matches = [...template.matchAll(/\{\{([^}]+)\}\}/g)];
  return [...new Set(matches.map((m) => m[1].trim()))];
}

function renderPrompts() {
  const container = document.getElementById("prompt-list");
  const q = state.promptQuery.trim().toLowerCase();
  const localizedPrompts = state.prompts.map((raw) => acoLocalizePrompt(raw, state.lang));
  const items = localizedPrompts.filter((p) => {
    if (!q) return true;
    return p.title.toLowerCase().includes(q) || (p.category || "").toLowerCase().includes(q) || p.content.toLowerCase().includes(q);
  });

  if (items.length === 0) {
    container.innerHTML = `<div class="empty-state">${escapeHtml(t("emptyPrompts"))}</div>`;
    return;
  }

  container.innerHTML = "";
  items.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-header">
        <span class="card-title">${escapeHtml(p.title)}</span>
        ${p.category ? `<span class="badge badge-cat">${escapeHtml(p.category)}</span>` : ""}
      </div>
      <div class="snippet">${escapeHtml(p.content)}</div>
      <div class="card-meta">
        <button type="button" class="btn btn-primary btn-xs" data-action="insert">${escapeHtml(t("insert"))}</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="copy">${escapeHtml(t("copy"))}</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="edit">${escapeHtml(t("edit"))}</button>
        <button type="button" class="btn btn-danger btn-xs" data-action="delete">${escapeHtml(t("del"))}</button>
      </div>
    `;
    card.querySelector('[data-action="insert"]').addEventListener("click", () => handlePromptUse(p, "insert"));
    card.querySelector('[data-action="copy"]').addEventListener("click", () => handlePromptUse(p, "copy"));
    card.querySelector('[data-action="edit"]').addEventListener("click", () => {
      document.getElementById("modal-prompt-title").textContent = t("edit");
      document.getElementById("prompt-id-input").value = p.id;
      document.getElementById("prompt-title-input").value = p.title;
      document.getElementById("prompt-category-input").value = p.category || "";
      document.getElementById("prompt-content-input").value = p.content;
      document.getElementById("modal-prompt").showModal();
    });
    card.querySelector('[data-action="delete"]').addEventListener("click", async () => {
      const idx = state.prompts.findIndex((x) => x.id === p.id);
      const snapshot = { ...p };
      state.prompts = state.prompts.filter((x) => x.id !== p.id);
      await saveState(["prompts"]);
      renderAll();
      showUndo(t("undoPromptDeleted"), async () => {
        if (!state.prompts.some((x) => x.id === snapshot.id)) {
          state.prompts.splice(Math.min(idx < 0 ? state.prompts.length : idx, state.prompts.length), 0, snapshot);
        }
        await saveState(["prompts"]);
        renderAll();
      });
    });
    container.appendChild(card);
  });
}

async function dispatchPromptText(text, mode) {
  if (mode === "copy") {
    await navigator.clipboard.writeText(text);
    showStatus(t("toastCopied"));
    return;
  }
  const tab = await getActiveTab();
  if (!tab || !tab.id) return showStatus(t("noActiveTab"));
  chrome.tabs.sendMessage(tab.id, { type: "INSERT_PROMPT", payload: { text } }, (res) => {
    if (chrome.runtime.lastError || !res || !res.ok) {
      navigator.clipboard.writeText(text);
      showStatus(t("copiedClipboard"));
    } else {
      showStatus(t("toastInserted"));
    }
  });
}

function handlePromptUse(prompt, mode) {
  const vars = extractVariables(prompt.content);
  if (vars.length === 0) return dispatchPromptText(prompt.content, mode);
  state.activeVariablePrompt = prompt;
  document.getElementById("modal-vars-title").textContent = prompt.title;
  document.getElementById("variables-fields").innerHTML = vars
    .map((v) => `<label class="field"><span>${escapeHtml(v)}</span><textarea rows="2" data-var="${escapeHtml(v)}"></textarea></label>`)
    .join("");
  document.getElementById("modal-variables").showModal();
}

function buildFilledPrompt() {
  let text = state.activeVariablePrompt.content;
  document.querySelectorAll("#variables-fields [data-var]").forEach((input) => {
    text = text.split(`{{${input.getAttribute("data-var")}}}`).join(input.value);
  });
  return text;
}

function renderStats() {
  document.getElementById("stats-summary").innerHTML = `
    <div class="stat-item"><div class="stat-num">${Object.keys(state.chats).length}</div><div class="stat-label">${escapeHtml(t("statChats"))}</div></div>
    <div class="stat-item"><div class="stat-num">${state.folders.length}</div><div class="stat-label">${escapeHtml(t("statFolders"))}</div></div>
    <div class="stat-item"><div class="stat-num">${state.prompts.length}</div><div class="stat-label">${escapeHtml(t("statPrompts"))}</div></div>
  `;
}

function exportWorkspaceBackup() {
  const payload = JSON.stringify(
    { version: "1.3.9", folders: state.folders, chats: state.chats, prompts: state.prompts, exportedAt: new Date().toISOString() },
    null,
    2
  );
  downloadBlobFile(payload, `ai-chat-organizer-backup-${Date.now()}.json`, "application/json");
  showStatus(t("backupDownloaded"));
}

function openInPanelHelp() {
  document.getElementById("modal-help").showModal();
}

document.getElementById("btn-open-help").addEventListener("click", openInPanelHelp);

const exportHelpBtn = document.getElementById("btn-export-open-help");
if (exportHelpBtn) exportHelpBtn.addEventListener("click", openInPanelHelp);

document.getElementById("btn-help-open-tab").addEventListener("click", () => {
  chrome.tabs.create({ url: chrome.runtime.getURL("help.html") });
});

document.getElementById("lang-select").addEventListener("change", async (e) => {
  state.lang = e.target.value;
  state.settings = { ...state.settings, language: state.lang };
  await chrome.storage.local.set({ settings: state.settings });
  applyTranslations();
  renderBillingState();
  renderAll();
});

document.getElementById("btn-open-upgrade").addEventListener("click", () => {
  // Always open the plan picker. The banner Upgrade button used to do nothing once the trial had expired.
  document.getElementById("modal-upgrade").showModal();
});
document.getElementById("btn-manage-plan").addEventListener("click", () => {
  document.getElementById("modal-upgrade").showModal();
});

document.getElementById("btn-sub-monthly").addEventListener("click", () => openCheckout("monthly"));
document.getElementById("btn-sub-yearly").addEventListener("click", () => openCheckout("yearly"));
document.getElementById("btn-modal-sub-monthly").addEventListener("click", () => openCheckout("monthly"));
document.getElementById("btn-modal-sub-yearly").addEventListener("click", () => openCheckout("yearly"));

document.getElementById("btn-paywall-activate").addEventListener("click", () =>
  handleActivateKey("paywall-key-input", "paywall-error")
);
document.getElementById("btn-modal-activate").addEventListener("click", () =>
  handleActivateKey("modal-key-input", "modal-upgrade-error", "modal-upgrade")
);
document.getElementById("btn-paywall-backup").addEventListener("click", exportWorkspaceBackup);

const tabButtons = Array.from(document.querySelectorAll(".tab"));
function activateTab(btn, moveFocus = false) {
  tabButtons.forEach((b) => {
    const isSelected = b === btn;
    b.classList.toggle("active", isSelected);
    b.setAttribute("aria-selected", String(isSelected));
    b.setAttribute("tabindex", isSelected ? "0" : "-1");
  });
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
  const panel = document.getElementById(`tab-${btn.dataset.tab}`);
  if (panel) panel.classList.add("active");
  if (moveFocus) btn.focus();
}

tabButtons.forEach((btn, idx) => {
  btn.addEventListener("click", () => activateTab(btn, false));
  btn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      activateTab(tabButtons[(idx + 1) % tabButtons.length], true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      activateTab(tabButtons[(idx - 1 + tabButtons.length) % tabButtons.length], true);
    } else if (e.key === "Home") {
      e.preventDefault();
      activateTab(tabButtons[0], true);
    } else if (e.key === "End") {
      e.preventDefault();
      activateTab(tabButtons[tabButtons.length - 1], true);
    }
  });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => document.getElementById(btn.dataset.closeModal).close());
});

let chatSearchTimer = null;
document.getElementById("chat-search").addEventListener("input", (e) => {
  state.chatQuery = e.target.value;
  clearTimeout(chatSearchTimer);
  chatSearchTimer = setTimeout(renderChats, 150);
});
document.getElementById("platform-filter").addEventListener("change", (e) => { state.selectedPlatform = e.target.value; renderChats(); });
document.getElementById("sort-select").addEventListener("change", async (e) => {
  state.settings = { ...state.settings, sortBy: e.target.value };
  await chrome.storage.local.set({ settings: state.settings });
  renderChats();
});
document.getElementById("prompt-search").addEventListener("input", (e) => { state.promptQuery = e.target.value; renderPrompts(); });

document.getElementById("btn-sync-active").addEventListener("click", async () => {
  if (!computeLicenseStatus(state.billing).allowed) return renderBillingState();
  try {
    const data = await captureActiveTabChat();
    if (!data.messages.length) return showStatus(t("noMessagesFound"));
    chrome.runtime.sendMessage({ type: "UPSERT_CHAT", payload: data }, async (res) => {
      if (res && res.ok) {
        await loadState();
        showStatus(t("indexedChat", { title: data.title.slice(0, 32), count: data.messages.length }));
      } else {
        showStatus(res && res.error ? res.error : t("toastSaveFailed"));
      }
    });
  } catch (err) {
    showStatus(err.message);
  }
});

document.getElementById("btn-export-folder").addEventListener("click", () => {
  const items = getFilteredChats();
  if (items.length === 0) return showStatus(t("noChatsToExport"));
  const folderObj = state.folders.find((f) => f.id === state.selectedFolder);
  const label = folderObj ? acoLocalizeFolderName(folderObj, state.lang) : state.selectedFolder === "unsorted" ? t("folderUnsorted") : t("folderAll");
  const toc = items.map((c, idx) => `${idx + 1}. ${c.title} (${c.platform.toUpperCase()})`).join("\n");
  const body = items.map((c) => chatToMarkdown(c)).join("\n\n========================================\n\n");
  const fullMd = `# AI Chat Export — ${label}\n\nExported: ${new Date().toISOString()} (${items.length} chats)\n\n## Table of Contents\n\n${toc}\n\n---\n\n${body}`;
  downloadBlobFile(fullMd, `${sanitizeFilename(label)}_bundle_${items.length}chats.md`, "text/markdown;charset=utf-8");
  showStatus(t("exportedChats", { count: items.length }));
});

document.getElementById("btn-viewer-open-url").addEventListener("click", () => {
  if (state.activeViewerChat && state.activeViewerChat.url) chrome.tabs.create({ url: state.activeViewerChat.url });
});
document.getElementById("btn-viewer-md").addEventListener("click", () => {
  if (state.activeViewerChat) exportChatAsMarkdown(state.activeViewerChat);
});
document.getElementById("btn-viewer-pdf").addEventListener("click", () => {
  if (state.activeViewerChat) exportChatAsPDF(state.activeViewerChat);
});
document.getElementById("btn-viewer-zip").addEventListener("click", () => {
  if (state.activeViewerChat) exportChatAsZip(state.activeViewerChat);
});

document.getElementById("btn-new-folder").addEventListener("click", () => {
  document.getElementById("folder-name-input").value = "";
  document.getElementById("modal-folder").showModal();
});

document.getElementById("form-folder").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("folder-name-input").value.trim();
  const color = document.getElementById("folder-color-input").value;
  if (!name) return;
  state.folders.push({ id: "folder_" + Date.now(), name, color });
  await saveState(["folders"]);
  document.getElementById("modal-folder").close();
  renderAll();
});

document.getElementById("btn-new-prompt").addEventListener("click", () => {
  document.getElementById("modal-prompt-title").textContent = t("newPrompt");
  document.getElementById("prompt-id-input").value = "";
  document.getElementById("prompt-title-input").value = "";
  document.getElementById("prompt-category-input").value = "";
  document.getElementById("prompt-content-input").value = "";
  document.getElementById("modal-prompt").showModal();
});

document.getElementById("form-prompt").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("prompt-id-input").value;
  const title = document.getElementById("prompt-title-input").value.trim();
  const category = document.getElementById("prompt-category-input").value.trim();
  const content = document.getElementById("prompt-content-input").value.trim();
  if (!title || !content) return;
  if (id) {
    const idx = state.prompts.findIndex((p) => p.id === id);
    if (idx !== -1) state.prompts[idx] = { id, title, category, content, customized: true };
  } else {
    state.prompts.unshift({ id: "prompt_" + Date.now(), title, category, content });
  }
  await saveState(["prompts"]);
  document.getElementById("modal-prompt").close();
  renderAll();
});

document.getElementById("form-variables").addEventListener("submit", (e) => {
  e.preventDefault();
  const filled = buildFilledPrompt();
  document.getElementById("modal-variables").close();
  dispatchPromptText(filled, "insert");
});

document.getElementById("btn-vars-copy").addEventListener("click", () => {
  const filled = buildFilledPrompt();
  document.getElementById("modal-variables").close();
  dispatchPromptText(filled, "copy");
});

document.getElementById("btn-export-active-md").addEventListener("click", async () => {
  try {
    const data = await captureActiveTabChat();
    if (!data.messages.length) return showStatus(t("noMessagesFound"));
    exportChatAsMarkdown(data);
  } catch (err) { showStatus(err.message); }
});

document.getElementById("btn-export-active-pdf").addEventListener("click", async () => {
  try {
    const data = await captureActiveTabChat();
    if (!data.messages.length) return showStatus(t("noMessagesFound"));
    exportChatAsPDF(data);
  } catch (err) { showStatus(err.message); }
});

document.getElementById("btn-export-active-zip").addEventListener("click", async () => {
  try {
    const data = await captureActiveTabChat();
    if (!data.messages.length) return showStatus(t("noMessagesFound"));
    await exportChatAsZip(data);
  } catch (err) { showStatus(err.message); }
});

document.getElementById("btn-backup-json").addEventListener("click", exportWorkspaceBackup);

document.getElementById("input-restore-json").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  const mode = document.querySelector('input[name="restore-mode"]:checked')?.value || "merge";

  let clean = null;
  try {
    clean = sanitizeImport(JSON.parse(await file.text()));
  } catch (_) {
    clean = null;
  }
  const total = clean ? clean.folders.length + Object.keys(clean.chats).length + clean.prompts.length : 0;
  if (!clean || total === 0) return showStatus(t("invalidBackup"));

  if (mode === "replace") {
    if (!confirm(t("confirmReplace"))) return;
    exportWorkspaceBackup(); // safety copy of the current data before anything is overwritten
    state.folders = clean.folders;
    state.chats = clean.chats;
    state.prompts = clean.prompts;
  } else {
    const folderMap = new Map(state.folders.map((f) => [f.id, f]));
    clean.folders.forEach((f) => folderMap.set(f.id, f));
    state.folders = Array.from(folderMap.values());

    const mergedChats = { ...state.chats };
    Object.entries(clean.chats).forEach(([id, incoming]) => {
      if (!mergedChats[id] || (incoming.updatedAt || 0) >= (mergedChats[id].updatedAt || 0)) {
        mergedChats[id] = incoming;
      }
    });
    state.chats = mergedChats;

    const promptMap = new Map(state.prompts.map((p) => [p.id, p]));
    clean.prompts.forEach((p) => promptMap.set(p.id, p));
    state.prompts = Array.from(promptMap.values());
  }

  await saveState(["folders", "chats", "prompts"]);
  renderAll();
  let msg = t("restoreDone", {
    chats: Object.keys(clean.chats).length,
    folders: clean.folders.length,
    prompts: clean.prompts.length
  });
  if (clean.skipped > 0) msg += " " + t("restoreSkipped", { count: clean.skipped });
  showStatus(msg, 4500);
});

setInterval(() => renderBillingState(), 60000);

// Debounced: auto-save writes chats every few seconds while the user is chatting.
let reloadTimer = null;
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(loadState, 400);
});

loadState();
