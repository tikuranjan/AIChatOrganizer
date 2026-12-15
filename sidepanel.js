// AI Chat Box v1.9.41 — Side Panel Controller (14 Languages + Trial & Subscription)

const state = {
  folders: [],
  chats: {},
  prompts: [],
  rules: [],
  chains: [],
  billing: {},
  settings: {},
  lang: detectDefaultLocale(),
  selectedFolder: "all",
  selectedPlatform: "all",
  chatQuery: "",
  promptQuery: "",
  activePromptSubtab: "prompts",
  activeVariablePrompt: null,
  activeVariableChain: null,
  activeChainRunner: null,
  activeViewerChat: null,
  activeHandoffChat: null,
  viewerBookmarksOnly: false,
  activeAiPlatform: null,
  collapsedFolderIds: new Set(),
  folderTreeCollapsed: false
};

function t(key, vars) {
  return acoT(state.lang, key, vars);
}

function showStatus(msg, duration = 2600) {
  const bar = document.getElementById("status-bar");
  bar.textContent = msg;
  bar.classList.add("visible");

  // Also show inside any open <dialog> because top-layer dialogs cover #status-bar
  document.querySelectorAll(".modal-status-banner").forEach((el) => {
    el.hidden = true;
  });
  const openDialog = document.querySelector("dialog[open]");
  let modalBanner = null;
  if (openDialog) {
    modalBanner = openDialog.querySelector(".modal-status-banner");
    if (!modalBanner) {
      modalBanner = document.createElement("div");
      modalBanner.className = "modal-status-banner";
      modalBanner.setAttribute("role", "status");
      modalBanner.setAttribute("aria-live", "polite");
      const actions = openDialog.querySelector(".modal-actions");
      if (actions) openDialog.insertBefore(modalBanner, actions);
      else openDialog.appendChild(modalBanner);
    }
    modalBanner.textContent = msg;
    modalBanner.hidden = false;
  }

  clearTimeout(window.__ACO_STATUS_TIMER__);
  window.__ACO_STATUS_TIMER__ = setTimeout(() => {
    bar.classList.remove("visible");
    if (modalBanner) modalBanner.hidden = true;
  }, duration);
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const KNOWN_PLATFORMS = ["chatgpt", "claude", "gemini", "grok", "copilot", "perplexity", "deepseek", "mistral", "poe"];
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
        // Only self-contained data: URLs survive restore. Remote URLs from a backup file would be
        // fetched automatically (privacy leak / probing), so they are dropped.
        .filter((a) => a && typeof a.url === "string" && /^data:/i.test(a.url))
        .map((a) => ({
          kind: a.kind === "attachment" ? "attachment" : "media",
          mediaType: String(a.mediaType || "file").slice(0, 20),
          url: a.url,
          filename: String(a.filename || "file.bin").slice(0, 120),
          messageIndex: Number.isInteger(a.messageIndex) ? a.messageIndex : 0
        }))
    : [];
  const bookmarks = Array.isArray(c.bookmarks)
    ? Array.from(new Set(c.bookmarks.filter((i) => Number.isInteger(i) && i >= 0 && i < messages.length))).sort((a, b) => a - b)
    : [];
  return {
    id: String(key).slice(0, 300),
    platform: safePlatform(c.platform),
    url,
    title: typeof c.title === "string" && c.title.trim() ? c.title.slice(0, 300) : t("untitledChat"),
    folderId: typeof c.folderId === "string" ? c.folderId.slice(0, 200) : null,
    pinned: Boolean(c.pinned),
    bookmarks,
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
        color: isHexColor(f.color) ? f.color : "#4f46e5",
        parentId: typeof f.parentId === "string" && f.parentId && f.parentId !== f.id ? f.parentId.slice(0, 200) : null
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
        content: p.content.slice(0, 20000),
        customized: Boolean(p.customized)
      });
    } else {
      skipped++;
    }
  });
  const rules = [];
  (Array.isArray(parsed.rules) ? parsed.rules : []).forEach((r) => {
    if (r && typeof r.id === "string" && Array.isArray(r.keywords) && typeof r.folderId === "string") {
      const keywords = r.keywords.map((k) => String(k || "").trim().slice(0, 60)).filter(Boolean);
      if (keywords.length > 0) {
        rules.push({
          id: r.id.slice(0, 200),
          keywords,
          platform: ["all", "chatgpt", "claude", "gemini", "grok", "copilot", "perplexity", "deepseek", "mistral", "poe"].includes(r.platform) ? r.platform : "all",
          folderId: r.folderId.slice(0, 200),
          enabled: r.enabled !== false
        });
      }
    }
  });
  const chains = [];
  (Array.isArray(parsed.chains) ? parsed.chains : []).forEach((ch) => {
    if (ch && typeof ch.id === "string" && typeof ch.title === "string" && Array.isArray(ch.steps)) {
      const steps = ch.steps.map((s) => String(s || "").trim().slice(0, 20000)).filter(Boolean);
      if (ch.title.trim() && steps.length > 0) {
        chains.push({
          id: ch.id.slice(0, 200),
          title: ch.title.slice(0, 200),
          category: typeof ch.category === "string" ? ch.category.slice(0, 100) : "",
          steps,
          customized: Boolean(ch.customized)
        });
      }
    }
  });
  return { folders, chats, prompts, rules, chains, skipped };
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
  const text = msgs.map((m) => `${m.role}: ${(m.content || "").replace(/^#{1,6}\s*(You said|Gemini said)\s*/i, "")}`).join("\n\n");
  plainTextCache.set(chat.id, { updatedAt: chat.updatedAt, n: msgs.length, text });
  return text;
}

function markExportCompleted() {
  if (state.settings.hasCompletedExport) return;
  state.settings = { ...state.settings, hasCompletedExport: true };
  chrome.storage.local.set({ settings: state.settings });
  renderReviewPrompt();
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
  markExportCompleted();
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

  const driveSel = document.getElementById("drive-backup-select");
  if (driveSel && !driveSel.value) {
    const msg = typeof driveIsConfigured === "function" && !driveIsConfigured()
      ? t("driveNotConfigured")
      : t("driveNoBackups");
    driveSel.innerHTML = `<option value="">${escapeHtml(msg)}</option>`;
  }

  if (typeof acoRenderHelpAccordion === "function") {
    acoRenderHelpAccordion(document.getElementById("help-accordion"), state.lang);
  }
  if (state.activeViewerChat) renderChatViewerBody();
}

function hasProAccess() {
  return computeLicenseStatus(state.billing).hasProAccess;
}

function openUpgradeModal(reasonText = "") {
  const reasonEl = document.getElementById("upgrade-reason");
  if (reasonEl) {
    if (reasonText) {
      reasonEl.textContent = reasonText;
      reasonEl.hidden = false;
    } else {
      reasonEl.textContent = "";
      reasonEl.hidden = true;
    }
  }
  const errEl = document.getElementById("modal-upgrade-error");
  if (errEl) errEl.textContent = "";
  document.getElementById("modal-upgrade").showModal();
}

function renderBillingState() {
  const status = computeLicenseStatus(state.billing);
  const banner = document.getElementById("billing-banner");
  const bannerText = document.getElementById("billing-banner-text");
  const workspace = document.getElementById("main-workspace");
  const syncBtn = document.getElementById("btn-sync-active");
  const proPill = document.getElementById("pro-pill");
  const planSummary = document.getElementById("plan-status-summary");

  // Workspace is ALWAYS accessible (7-day full trial -> Free Forever with 3 folders & 5 prompts)
  workspace.hidden = false;
  syncBtn.disabled = false;

  if (status.state === "pro") {
    proPill.hidden = false;
    proPill.textContent = t("proBadge");
    banner.hidden = true;
    banner.classList.remove("expired", "free-tier");
    const monthlyTag = `${t("priceMonthly")} ${t("perMonth")}`;
    const yearlyTag = `${t("priceYearly")} ${t("perYear")}`;
    const planLabel = status.plan === "monthly" ? `${t("planMonthly")} (${monthlyTag})` : `${t("planYearly")} (${yearlyTag})`;
    planSummary.textContent = t("planActive", { plan: planLabel });
  } else if (status.state === "trial") {
    proPill.hidden = true;
    banner.hidden = false;
    banner.classList.remove("expired", "free-tier");
    const rem = formatRemainingTime(status.remainingMs, state.lang);
    bannerText.textContent = t("trialBanner", { time: rem });
    planSummary.textContent = `${t("trialBanner", { time: rem })} · ${t("priceMonthly")}${t("perMonth")} ${t("orWord")} ${t("priceYearly")}${t("perYear")}`;
  } else {
    proPill.hidden = true;
    banner.hidden = false;
    banner.classList.remove("expired");
    banner.classList.add("free-tier");
    bannerText.textContent = t("freePlanBanner");
    planSummary.textContent = `${t("freePlanBanner")} · ${t("priceMonthly")}${t("perMonth")} ${t("orWord")} ${t("priceYearly")}${t("perYear")}`;
  }
}

function openCheckout(planId) {
  const plan = ACO_BILLING_CONFIG.PLANS[planId];
  // Refuse placeholder and sandbox links instead of sending users to a dead or test page.
  if (!plan || !checkoutLinkIsAllowed(plan.checkoutUrl)) {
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
  const data = await chrome.storage.local.get(["folders", "chats", "prompts", "rules", "chains", "billing", "settings"]);
  state.folders = data.folders || [];
  state.chats = data.chats || {};
  state.prompts = data.prompts || [];
  state.rules = data.rules || [];
  state.chains = data.chains || [];
  state.settings = data.settings || {};
  state.folderTreeCollapsed = Boolean(state.settings.folderTreeCollapsed);
  syncThemeControls(state.settings.theme || "system");
  document.getElementById("sort-select").value = getSortMode();

  const startsOnInstall = ACO_BILLING_CONFIG.TRIAL_START_MODE === "install";
  if (!data.billing) {
    state.billing = {
      trialStartAt: startsOnInstall ? Date.now() : null,
      isPro: false,
      plan: null,
      licenseKey: null,
      expiresAt: null
    };
    await chrome.storage.local.set({ billing: state.billing });
  } else {
    state.billing = data.billing;
    if (startsOnInstall && !state.billing.trialStartAt) {
      state.billing.trialStartAt = Date.now();
      await chrome.storage.local.set({ billing: state.billing });
    }
  }

  if (state.settings.language && ACO_TRANSLATIONS[state.settings.language]) {
    state.lang = state.settings.language;
  } else {
    state.lang = detectDefaultLocale();
  }

  populateLanguageSelect();
  applyTranslations();
  // Re-check the Polar license when it is due (cancellations and expiry show up here as "not found").
  try {
    const refreshed = await refreshLicenseIfDue(state.billing);
    if (JSON.stringify(refreshed) !== JSON.stringify(state.billing)) {
      state.billing = refreshed;
      await chrome.storage.local.set({ billing: refreshed });
    }
  } catch (_) {}
  const autoAiChk = document.getElementById("chk-auto-sort-ai");
  if (autoAiChk) autoAiChk.checked = isAutoSortByAiEnabled();
  await syncActiveAiPlatform(false);
  renderBillingState();
  renderOfferBanner();
  renderAll();
}

let offerDismissed = false; // in memory only: the banner returns when the side panel is reopened

document.getElementById("btn-offer-dismiss").addEventListener("click", () => {
  offerDismissed = true;
  document.getElementById("offer-banner").hidden = true;
});

function renderOfferBanner() {
  const box = document.getElementById("offer-banner");
  if (!box) return;
  if (offerDismissed || !offerIsActive()) {
    box.hidden = true;
    return;
  }
  const o = ACO_BILLING_CONFIG.OFFER;
  const p = offerPrices(state.lang);
  const badgeKey = o.duration === "once" ? "offerBadgeOnce" : "offerBadge";
  document.getElementById("offer-title").textContent = t(badgeKey, {
    percent: o.percent,
    price_mo_offer: p.monthly,
    price_yr_offer: p.yearly
  });
  const note = document.getElementById("offer-note");
  note.textContent = o.endsAt
    ? t("offerNote", { date: formatChatDate(Date.parse(o.endsAt)) })
    : t("offerNoteOpen");
  note.hidden = false;
  box.hidden = false;
}

async function saveState(keys) {
  const payload = {};
  keys.forEach((k) => (payload[k] = state[k]));
  await chrome.storage.local.set(payload);
}

const AI_PLATFORM_DISPLAY = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  gemini: "Gemini",
  grok: "Grok",
  copilot: "Copilot",
  perplexity: "Perplexity",
  deepseek: "DeepSeek",
  mistral: "Mistral",
  poe: "Poe"
};

function detectPlatformFromUrl(rawUrl = "") {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.toLowerCase();
    const path = (u.pathname || "").toLowerCase();
    if (host.includes("chatgpt.com") || host.includes("chat.openai.com")) return "chatgpt";
    if (host.includes("claude.ai")) return "claude";
    if (host.includes("gemini.google.com")) return "gemini";
    if (host.includes("grok.com") || (host.includes("x.com") && path.startsWith("/i/grok"))) return "grok";
    if (host.includes("copilot.microsoft.com") || host.includes("m365.cloud.microsoft")) return "copilot";
    if (host.includes("perplexity.ai")) return "perplexity";
    if (host.includes("deepseek.com")) return "deepseek";
    if (host.includes("chat.mistral.ai")) return "mistral";
    if (host.includes("poe.com")) return "poe";
  } catch (_) {}
  return null;
}

function isAutoSortByAiEnabled() {
  return !(state.settings && state.settings.autoSortByActiveAi === false);
}

function getEffectiveActiveAi() {
  if (!isAutoSortByAiEnabled()) return null;
  if (state.selectedPlatform && state.selectedPlatform !== "all") return null;
  return state.activeAiPlatform || null;
}

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function syncActiveAiPlatform(shouldRender = true) {
  try {
    const tab = await getActiveTab();
    const detected = detectPlatformFromUrl(tab && tab.url);
    if (detected !== state.activeAiPlatform) {
      state.activeAiPlatform = detected;
      if (shouldRender) {
        renderFolders();
        renderChats();
      }
    }
  } catch (_) {}
}

async function captureActiveTabChat() {
  const tab = await getActiveTab();
  if (!tab || !tab.id) throw new Error(t("noActiveTab"));
  // Not an AI chat site at all (Google Docs, Amazon, ...): say so instead of failing silently.
  if (tab.url && !detectPlatformFromUrl(tab.url)) throw new Error(t("notAiChatPage"));
  // Make sure the reader is running in this tab (injects it if the page was open before an update).
  const ready = await new Promise((resolve) => {
    chrome.runtime.sendMessage({ type: "ENSURE_CONTENT", tabId: tab.id }, (res) => {
      resolve(!chrome.runtime.lastError && Boolean(res && res.ok));
    });
  });
  if (!ready) throw new Error(t("reloadPageToSave"));
  return new Promise((resolve, reject) => {
    chrome.tabs.sendMessage(tab.id, { type: "CAPTURE_ACTIVE_CHAT" }, (res) => {
      if (chrome.runtime.lastError || !res) {
        reject(new Error(t("reloadPageToSave")));
        return;
      }
      if (!res.ok) {
        reject(new Error(t("cannotReadPage")));
        return;
      }
      resolve(res.data);
    });
  });
}

// Escapes "<" that could open an HTML tag in prose, leaving code (fenced and inline) untouched and
// never double-escaping a "<" that is already escaped.
function escapeTagsOutsideCode(md) {
  return String(md || "")
    .split(/(```[\s\S]*?```|`[^`\n]+`)/)
    .map((part, i) => (i % 2 === 1 ? part : part.replace(/(?<!\\)<(?=[A-Za-z\/!?])/g, "\\<")))
    .join("");
}

function chatToMarkdown(chat) {
  const dateStr = new Date(chat.updatedAt || Date.now()).toISOString();
  const lines = [
    `# ${chat.title || t("untitledChat")}`,
    "",
    `- **Platform:** ${(chat.platform || "unknown").toUpperCase()}`,
    `- **URL:** ${chat.url || "N/A"}`,
    `- **Exported:** ${dateStr}`,
    "",
    "---",
    ""
  ];
  const bmSet = new Set(Array.isArray(chat.bookmarks) ? chat.bookmarks : []);
  (chat.messages || []).forEach((m, idx) => {
    lines.push(`## ${bmSet.has(idx) ? "★ " : ""}${m.role}`, "", escapeTagsOutsideCode(m.content), "");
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
  if (!hasProAccess()) return openUpgradeModal(t("proFeatureExport"));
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
  markExportCompleted();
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
  const safe = (rawName || "file.bin").replace(/[^a-zA-Z0-9._-]/g, "_").replace(/^\.+/, "").slice(0, 80) || "file.bin";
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

async function canExtensionFetchUrl(url) {
  if (typeof url !== "string" || !url) return false;
  if (url.startsWith("data:")) return true;
  if (!/^https?:\/\//i.test(url)) return false; // blob: URLs can only be fetched in the originating page tab
  try {
    const originPattern = `${new URL(url).origin}/*`;
    if (chrome.permissions && typeof chrome.permissions.contains === "function") {
      return await new Promise((resolve) => {
        chrome.permissions.contains({ origins: [originPattern] }, (ok) => resolve(Boolean(ok)));
      });
    }
  } catch (_) {}
  return false;
}

async function fetchSingleAssetFromExtension(asset) {
  const allowed = await canExtensionFetchUrl(asset && asset.url);
  if (!allowed) return { ...asset, ok: false, base64: null, mime: "" };
  try {
    const isData = asset.url.startsWith("data:");
    const resp = await fetch(asset.url, isData ? undefined : { credentials: "include" });
    if (!resp.ok) throw new Error("fetch failed");
    const buf = await resp.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let binary = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return { ...asset, ok: true, base64: btoa(binary), mime: resp.headers.get("content-type") || "" };
  } catch (_) {
    return { ...asset, ok: false, base64: null, mime: "" };
  }
}

async function streamAssetsIntoZip(assets = [], chatUrl = "", onAsset) {
  if (!assets || assets.length === 0) return;
  let fromPage = null;
  // 1. Prefer the tab on the chat's own site (handles blob: and same-origin authenticated URLs)
  try {
    const tab = await findTabForChat(chatUrl);
    if (tab && tab.id) {
      fromPage = await new Promise((resolve) => {
        chrome.tabs.sendMessage(tab.id, { type: "FETCH_MEDIA_ASSETS", payload: { assets } }, (res) => {
          if (chrome.runtime.lastError || !res || !res.ok) resolve(null);
          else resolve(res.assets);
        });
      });
    }
  } catch (_) {}

  // 2. Process one asset at a time and release its base64 buffer immediately after compressing into the ZIP
  const baseList = Array.isArray(fromPage) ? fromPage : assets.map((a) => ({ ...a, ok: false, base64: null, mime: "" }));
  for (let i = 0; i < baseList.length; i++) {
    let item = baseList[i];
    baseList[i] = null; // allow GC of page-fetched base64 string once processed
    if (!item || !item.ok || !item.base64) {
      item = await fetchSingleAssetFromExtension(item);
    }
    await onAsset(item);
    if (item) item.base64 = null;
  }
}

// Builds the archive incrementally without holding all uncompressed assets in memory at once.
async function buildChatZip(chat) {
  const zip = new MiniZipWriter();
  const usedPaths = new Set();
  const urlToLocalPath = new Map();
  const manifestAssets = [];
  let bundledCount = 0;

  await streamAssetsIntoZip(chat.assets || [], chat.url, async (item) => {
    if (item && item.ok && item.base64) {
      const folder = item.kind === "attachment" ? "attachments" : "media";
      const localPath = makeUniquePath(usedPaths, folder, item.filename);
      let bytes = base64ToUint8Array(item.base64);
      item.base64 = null;
      await zip.addBytesAsync(localPath, bytes);
      bytes = null;
      urlToLocalPath.set(item.url, localPath);
      bundledCount += 1;
      manifestAssets.push({
        kind: item.kind,
        mediaType: item.mediaType,
        localPath,
        sourceUrl: item.url,
        messageIndex: item.messageIndex
      });
    } else if (item) {
      manifestAssets.push({
        kind: item.kind,
        mediaType: item.mediaType,
        localPath: null,
        sourceUrl: item.url,
        messageIndex: item.messageIndex,
        note: "Could not fetch binary (CORS or expired session); open live chat tab to bundle."
      });
    }
  });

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

  await zip.addTextAsync("chat.md", md);
  md = null;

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

  let standaloneHtml = `<!DOCTYPE html>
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

  await zip.addTextAsync("chat.html", standaloneHtml);
  standaloneHtml = null;

  await zip.addTextAsync(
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

  const blob = await zip.toBlobAsync();
  const filename = `${sanitizeFilename(chat.title)}_${chat.platform}_bundle.zip`;
  return { blob, filename, bundledCount };
}

async function exportChatAsZip(chat) {
  if (!hasProAccess()) return openUpgradeModal(t("proFeatureExport"));
  showStatus(t("exportingZip"), 6000);
  let built;
  try {
    built = await buildChatZip(chat);
  } catch (err) {
    return showStatus(t(String(err.message).startsWith("zip_") ? "zipTooLarge" : "driveError", { status: "ZIP" }));
  }
  const { blob, filename, bundledCount } = built;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  showStatus(t("bundledNote", { name: filename, count: bundledCount }));
  markExportCompleted();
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


// ---------- Nested Subfolder Tree Helpers (v1.4.0) ----------
function computeFolderAiRelevanceMap(activeAi) {
  const map = new Map();
  if (!activeAi) return map;
  const aiNeedle = activeAi.toLowerCase();
  const aiDisplayNeedle = (AI_PLATFORM_DISPLAY[activeAi] || activeAi).toLowerCase();

  // Direct chat stats per folder
  const directCount = new Map();
  const directLatest = new Map();
  Object.values(state.chats || {}).forEach((c) => {
    if (!c || !c.folderId || c.platform !== activeAi) return;
    directCount.set(c.folderId, (directCount.get(c.folderId) || 0) + 1);
    const ts = Number(c.updatedAt || c.createdAt || 0);
    if (ts > (directLatest.get(c.folderId) || 0)) directLatest.set(c.folderId, ts);
  });

  // Enabled auto-folder rules targeting this AI platform
  const ruleFolderIds = new Set();
  (state.rules || []).forEach((r) => {
    if (r && r.enabled && r.folderId && r.platform === activeAi) {
      ruleFolderIds.add(r.folderId);
    }
  });

  state.folders.forEach((f) => {
    const subtree = getFolderAndDescendantIds(f.id);
    let aiChatCount = 0;
    let latestAiUpdatedAt = 0;
    let hasRule = false;
    subtree.forEach((fid) => {
      aiChatCount += directCount.get(fid) || 0;
      const ts = directLatest.get(fid) || 0;
      if (ts > latestAiUpdatedAt) latestAiUpdatedAt = ts;
      if (ruleFolderIds.has(fid)) hasRule = true;
    });
    const nameText = `${f.name || ""} ${acoLocalizeFolderName(f, state.lang)}`.toLowerCase();
    const hasNameMatch = nameText.includes(aiNeedle) || nameText.includes(aiDisplayNeedle);
    const isRelated = aiChatCount > 0 || hasRule || hasNameMatch;
    map.set(f.id, { isRelated, aiChatCount, latestAiUpdatedAt, hasRule, hasNameMatch });
  });
  return map;
}

function getOrderedFolderTree() {
  const activeAi = getEffectiveActiveAi();
  const relevanceMap = computeFolderAiRelevanceMap(activeAi);
  const originalIndex = new Map(state.folders.map((f, idx) => [f.id, idx]));

  const sortSiblings = (list) => {
    if (!activeAi) return list;
    return [...list].sort((a, b) => {
      const ra = relevanceMap.get(a.id) || { isRelated: false, aiChatCount: 0, latestAiUpdatedAt: 0 };
      const rb = relevanceMap.get(b.id) || { isRelated: false, aiChatCount: 0, latestAiUpdatedAt: 0 };
      if (ra.isRelated !== rb.isRelated) return rb.isRelated ? 1 : -1;
      if (ra.aiChatCount !== rb.aiChatCount) return rb.aiChatCount - ra.aiChatCount;
      if (ra.latestAiUpdatedAt !== rb.latestAiUpdatedAt) return rb.latestAiUpdatedAt - ra.latestAiUpdatedAt;
      return (originalIndex.get(a.id) || 0) - (originalIndex.get(b.id) || 0);
    });
  };

  const byId = new Map(state.folders.map((f) => [f.id, f]));
  const childrenMap = new Map();
  state.folders.forEach((f) => {
    const pid = f.parentId && byId.has(f.parentId) && f.parentId !== f.id ? f.parentId : null;
    if (!childrenMap.has(pid)) childrenMap.set(pid, []);
    childrenMap.get(pid).push(f);
  });

  const ordered = [];
  const visited = new Set();
  function walk(parentId, depth, prefixParts, ancestorTrail = []) {
    const list = sortSiblings(childrenMap.get(parentId) || []);
    list.forEach((f, idx) => {
      if (visited.has(f.id)) return;
      visited.add(f.id);
      const localName = acoLocalizeFolderName(f, state.lang);
      const pathParts = [...prefixParts, localName];
      const rel = relevanceMap.get(f.id) || { isRelated: false, aiChatCount: 0 };
      const rawKids = (childrenMap.get(f.id) || []).filter((c) => !visited.has(c.id));
      const isLast = idx === list.length - 1;
      ordered.push({
        folder: f,
        depth,
        localName,
        fullPath: pathParts.join(" / "),
        aiRelated: rel.isRelated,
        aiChatCount: rel.aiChatCount,
        hasChildren: rawKids.length > 0,
        isLastSibling: isLast,
        ancestorTrail
      });
      walk(f.id, depth + 1, pathParts, [...ancestorTrail, !isLast]);
    });
  }
  walk(null, 0, [], []);
  state.folders.forEach((f) => {
    if (!visited.has(f.id)) {
      const localName = acoLocalizeFolderName(f, state.lang);
      const rel = relevanceMap.get(f.id) || { isRelated: false, aiChatCount: 0 };
      ordered.push({
        folder: f,
        depth: 0,
        localName,
        fullPath: localName,
        aiRelated: rel.isRelated,
        aiChatCount: rel.aiChatCount,
        hasChildren: false,
        isLastSibling: true,
        ancestorTrail: []
      });
    }
  });
  return ordered;
}

function getFolderAndDescendantIds(rootId) {
  const set = new Set([rootId]);
  let added = true;
  while (added) {
    added = false;
    state.folders.forEach((f) => {
      if (f.parentId && set.has(f.parentId) && !set.has(f.id)) {
        set.add(f.id);
        added = true;
      }
    });
  }
  return set;
}

let activeFolderPopover = null;

function closeActiveFolderPopover(restoreFocus = false) {
  if (!activeFolderPopover) return;
  const { popover, trigger } = activeFolderPopover;
  popover.remove();
  trigger.setAttribute("aria-expanded", "false");
  activeFolderPopover = null;
  if (restoreFocus && trigger && typeof trigger.focus === "function") trigger.focus();
}

document.addEventListener("click", (e) => {
  if (!activeFolderPopover) return;
  if (
    !activeFolderPopover.popover.contains(e.target) &&
    !activeFolderPopover.trigger.contains(e.target)
  ) {
    closeActiveFolderPopover(false);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && activeFolderPopover) {
    e.preventDefault();
    e.stopPropagation();
    closeActiveFolderPopover(true);
  }
}, true);

function renderFolderDropdownTrigger(wrapper) {
  const trigger = wrapper.querySelector(".ftd-trigger");
  if (!trigger) return;
  const val = wrapper.dataset.value || "";
  const emptyLabel = wrapper.dataset.emptyLabel || "";
  const tree = getOrderedFolderTree();
  const match = tree.find((n) => n.folder.id === val);

  if (match) {
    const color = isHexColor(match.folder.color) ? match.folder.color : "#4f46e5";
    trigger.innerHTML = `<span class="chip-dot" aria-hidden="true" style="background:${color}"></span><span class="ftd-label">${escapeHtml(match.localName)}</span><span class="ftd-caret" aria-hidden="true">▾</span>`;
    trigger.title = match.fullPath || match.localName;
  } else {
    const fallbackText = emptyLabel || (tree[0] ? tree[0].localName : t("noFolder"));
    const fallbackDot = !emptyLabel && tree[0]
      ? `<span class="chip-dot" aria-hidden="true" style="background:${isHexColor(tree[0].folder.color) ? tree[0].folder.color : "#4f46e5"}"></span>`
      : "";
    trigger.innerHTML = `${fallbackDot}<span class="ftd-label">${escapeHtml(fallbackText)}</span><span class="ftd-caret" aria-hidden="true">▾</span>`;
    trigger.title = fallbackText;
  }
}

function openFolderDropdownPopover(wrapper, onChange) {
  if (wrapper.dataset.disabled === "true") return;
  const trigger = wrapper.querySelector(".ftd-trigger");
  if (activeFolderPopover && activeFolderPopover.trigger === trigger) {
    closeActiveFolderPopover(false);
    return;
  }
  closeActiveFolderPopover(false);

  const hostDialog = wrapper.closest("dialog[open]");
  const mountParent = hostDialog || document.body;

  const popover = document.createElement("div");
  popover.className = "ftd-popover";
  popover.setAttribute("role", "listbox");

  // Local collapsed state per dropdown open session (starts expanded, or mirrors user collapsed parents)
  const localCollapsed = new Set();

  const buildList = () => {
    popover.innerHTML = "";
    const currentVal = wrapper.dataset.value || "";
    const emptyLabel = wrapper.dataset.emptyLabel;

    if (emptyLabel !== undefined && emptyLabel !== null && emptyLabel !== "") {
      const emptyRow = document.createElement("div");
      emptyRow.className = "ftd-item ftd-empty-item" + (currentVal === "" ? " active" : "");
      emptyRow.setAttribute("role", "option");
      emptyRow.setAttribute("aria-selected", String(currentVal === ""));
      emptyRow.innerHTML = `<span class="ftd-check" aria-hidden="true">${currentVal === "" ? "✓" : ""}</span><span class="ftd-item-name">${escapeHtml(emptyLabel)}</span>`;
      emptyRow.addEventListener("click", (e) => {
        e.stopPropagation();
        wrapper.dataset.value = "";
        renderFolderDropdownTrigger(wrapper);
        closeActiveFolderPopover(true);
        if (typeof onChange === "function") onChange("");
      });
      popover.appendChild(emptyRow);
    }

    const tree = getOrderedFolderTree();
    const byId = new Map(state.folders.map((f) => [f.id, f]));
    const isHidden = (folder) => {
      let pid = folder.parentId;
      const seen = new Set();
      while (pid && byId.has(pid) && !seen.has(pid)) {
        if (localCollapsed.has(pid)) return true;
        seen.add(pid);
        pid = byId.get(pid).parentId;
      }
      return false;
    };

    tree.forEach(({ folder, depth, localName, fullPath, hasChildren, isLastSibling, ancestorTrail }) => {
      if (isHidden(folder)) return;
      const isSelected = currentVal === folder.id;
      const isCollapsed = localCollapsed.has(folder.id);
      const color = isHexColor(folder.color) ? folder.color : "#4f46e5";

      const row = document.createElement("div");
      row.className = "ftd-item" + (isSelected ? " active" : "");
      row.setAttribute("role", "option");
      row.setAttribute("aria-selected", String(isSelected));
      if (fullPath) row.title = fullPath;

      const check = document.createElement("span");
      check.className = "ftd-check";
      check.setAttribute("aria-hidden", "true");
      check.textContent = isSelected ? "✓" : "";
      row.appendChild(check);

      if (depth > 0) {
        const guides = document.createElement("span");
        guides.className = "folder-tree-guides";
        guides.setAttribute("aria-hidden", "true");
        for (let d = 0; d < depth - 1; d++) {
          const seg = document.createElement("span");
          seg.className = "tree-guide-seg" + (ancestorTrail[d] ? " has-line" : "");
          guides.appendChild(seg);
        }
        const elbow = document.createElement("span");
        elbow.className = "tree-guide-elbow" + (isLastSibling ? " is-last" : "");
        guides.appendChild(elbow);
        row.appendChild(guides);
      }

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "folder-tree-toggle" + (hasChildren ? "" : " is-leaf");
      toggle.tabIndex = -1;
      toggle.setAttribute("aria-hidden", String(!hasChildren));
      toggle.textContent = hasChildren ? (isCollapsed ? "▸" : "▾") : "•";
      if (hasChildren) {
        toggle.addEventListener("click", (e) => {
          e.stopPropagation();
          if (localCollapsed.has(folder.id)) localCollapsed.delete(folder.id);
          else localCollapsed.add(folder.id);
          buildList();
          positionPopover();
        });
      }
      row.appendChild(toggle);

      const dot = document.createElement("span");
      dot.className = "chip-dot";
      dot.setAttribute("aria-hidden", "true");
      dot.style.background = color;
      row.appendChild(dot);

      const nameEl = document.createElement("span");
      nameEl.className = "ftd-item-name";
      nameEl.textContent = localName;
      row.appendChild(nameEl);

      row.addEventListener("click", (e) => {
        e.stopPropagation();
        wrapper.dataset.value = folder.id;
        renderFolderDropdownTrigger(wrapper);
        closeActiveFolderPopover(true);
        if (typeof onChange === "function") onChange(folder.id);
      });

      popover.appendChild(row);
    });
  };

  const positionPopover = () => {
    const rect = trigger.getBoundingClientRect();
    const minW = Math.max(rect.width, 210);
    const maxW = Math.min(320, window.innerWidth - 16);
    popover.style.minWidth = `${Math.min(minW, maxW)}px`;
    popover.style.maxWidth = `${maxW}px`;

    const popH = Math.min(popover.scrollHeight || 240, 260);
    const spaceBelow = window.innerHeight - rect.bottom - 8;
    const spaceAbove = rect.top - 8;
    if (spaceBelow < popH && spaceAbove > spaceBelow) {
      popover.style.top = `${Math.max(8, rect.top - popH - 4)}px`;
    } else {
      popover.style.top = `${Math.min(window.innerHeight - popH - 8, rect.bottom + 4)}px`;
    }
    const leftPos = Math.max(8, Math.min(rect.left, window.innerWidth - Math.min(minW, maxW) - 8));
    popover.style.left = `${leftPos}px`;
  };

  buildList();
  mountParent.appendChild(popover);
  trigger.setAttribute("aria-expanded", "true");
  activeFolderPopover = { popover, trigger, wrapper };
  positionPopover();
}

function setupFolderTreeDropdown(wrapper, { selectedId = "", emptyLabel = null, ariaLabel = "", disabled = false, disabledText = "", onChange = null } = {}) {
  if (!wrapper) return;
  wrapper.classList.add("ftd-wrap");
  wrapper.dataset.value = selectedId || "";
  wrapper.dataset.emptyLabel = emptyLabel !== null ? emptyLabel : "";
  wrapper.dataset.disabled = disabled ? "true" : "false";

  let trigger = wrapper.querySelector(".ftd-trigger");
  if (!trigger) {
    trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "ftd-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    wrapper.innerHTML = "";
    wrapper.appendChild(trigger);
  }
  if (ariaLabel) trigger.setAttribute("aria-label", ariaLabel);
  trigger.disabled = Boolean(disabled);
  wrapper._ftdOnChange = onChange;

  if (!trigger._ftdBound) {
    trigger._ftdBound = true;
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      openFolderDropdownPopover(wrapper, wrapper._ftdOnChange);
    });
  }

  if (disabled && disabledText) {
    trigger.innerHTML = `<span class="ftd-label">${escapeHtml(disabledText)}</span><span class="ftd-caret" aria-hidden="true">▾</span>`;
  } else {
    renderFolderDropdownTrigger(wrapper);
  }
}

function getFilteredChats() {
  const parsed = parseSearchQuery(state.chatQuery);
  const tree = getOrderedFolderTree();
  const folderPathById = Object.fromEntries(tree.map((n) => [n.folder.id, n.fullPath.toLowerCase()]));
  const selectedFolderSet =
    state.selectedFolder !== "all" && state.selectedFolder !== "unsorted"
      ? getFolderAndDescendantIds(state.selectedFolder)
      : null;

  return Object.values(state.chats)
    .filter((c) => {
      if (state.selectedPlatform !== "all" && c.platform !== state.selectedPlatform) return false;
      if (parsed.platformFilter && c.platform !== parsed.platformFilter) return false;
      if (state.selectedFolder === "unsorted" && c.folderId) return false;
      if (selectedFolderSet && !selectedFolderSet.has(c.folderId)) return false;
      if (parsed.folderFilter) {
        const fname = c.folderId ? folderPathById[c.folderId] || "" : "unsorted";
        if (!fname.includes(parsed.folderFilter)) return false;
      }
      if (parsed.words.length > 0) {
        const haystack = `${c.title || ""}\n${getChatPlainText(c)}`.toLowerCase();
        return parsed.words.every((w) => haystack.includes(w));
      }
      return true;
    })
    .sort((a, b) => {
      const pinDiff = Number(b.pinned) - Number(a.pinned);
      if (pinDiff !== 0) return pinDiff;
      const activeAi = getEffectiveActiveAi();
      if (activeAi) {
        const aiDiff = (b.platform === activeAi ? 1 : 0) - (a.platform === activeAi ? 1 : 0);
        if (aiDiff !== 0) return aiDiff;
      }
      return chatComparator(getSortMode())(a, b);
    });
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

function updateViewerMinimapActive() {
  const bodyEl = document.getElementById("viewer-body");
  const mmEl = document.getElementById("viewer-minimap");
  if (!bodyEl || !mmEl || mmEl.hidden) return;
  const msgEls = Array.from(bodyEl.querySelectorAll(".viewer-msg[data-turn-idx]"));
  if (!msgEls.length) return;
  const bodyTop = bodyEl.getBoundingClientRect().top;
  let activeTurn = msgEls[0].getAttribute("data-turn-idx");
  for (const el of msgEls) {
    if (el.getBoundingClientRect().top - bodyTop <= 48) {
      activeTurn = el.getAttribute("data-turn-idx");
    } else {
      break;
    }
  }
  mmEl.querySelectorAll(".vmm-tick").forEach((tick) => {
    tick.classList.toggle("active", tick.getAttribute("data-turn-idx") === activeTurn);
  });
}

async function toggleViewerMessageBookmark(turnIndex) {
  const chat = state.activeViewerChat;
  if (!chat) return;
  const set = new Set(Array.isArray(chat.bookmarks) ? chat.bookmarks : []);
  if (set.has(turnIndex)) set.delete(turnIndex);
  else set.add(turnIndex);
  chat.bookmarks = Array.from(set).sort((a, b) => a - b);
  if (state.chats[chat.id]) {
    state.chats[chat.id].bookmarks = chat.bookmarks;
    await saveState(["chats"]);
    renderChats();
  }
  renderChatViewerBody();
}

function renderChatViewerBody() {
  const chat = state.activeViewerChat;
  if (!chat) return;
  const messages = chat.messages || [];
  const bmSet = new Set(Array.isArray(chat.bookmarks) ? chat.bookmarks : []);
  const bmCount = Array.from(bmSet).filter((i) => i >= 0 && i < messages.length).length;

  const filterBtn = document.getElementById("btn-viewer-bookmarks-filter");
  if (filterBtn) {
    filterBtn.textContent = t("bookmarksFilter", { count: bmCount });
    filterBtn.classList.toggle("active", state.viewerBookmarksOnly);
  }

  const items = messages
    .map((m, idx) => ({ m, idx, isBm: bmSet.has(idx) }))
    .filter((entry) => !state.viewerBookmarksOnly || entry.isBm);

  const bodyEl = document.getElementById("viewer-body");
  if (items.length === 0) {
    bodyEl.innerHTML = `<div class="empty-state">${escapeHtml(t("noBookmarkedTurns"))}</div>`;
  } else {
    bodyEl.innerHTML = items
      .map(
        ({ m, idx, isBm }) => `
        <div class="viewer-msg ${m.role.toLowerCase()}${isBm ? " bookmarked" : ""}" data-turn-idx="${idx}">
          <div class="viewer-msg-head">
            <div class="viewer-role">#${idx + 1} · ${escapeHtml(m.role)}</div>
            <button type="button" class="btn-bm-turn${isBm ? " active" : ""}" data-bookmark-idx="${idx}" aria-pressed="${isBm}" aria-label="${escapeHtml(t(isBm ? "unbookmarkTurn" : "bookmarkTurn"))}" title="${escapeHtml(t(isBm ? "unbookmarkTurn" : "bookmarkTurn"))}">${isBm ? "★" : "☆"}</button>
          </div>
          <div class="viewer-content">${renderMessageHtml(m.content)}</div>
        </div>`
      )
      .join("");
  }

  bodyEl.querySelectorAll("[data-bookmark-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-bookmark-idx"));
      toggleViewerMessageBookmark(idx);
    });
  });

  const mmEl = document.getElementById("viewer-minimap");
  if (mmEl) {
    mmEl.innerHTML = messages
      .map((m, idx) => {
        const isBm = bmSet.has(idx);
        const preview = (m.content || "").replace(/\s+/g, " ").slice(0, 80);
        const title = `${isBm ? "★ " : ""}${t("minimapTurnLabel", { num: idx + 1, role: m.role })}: ${preview}`;
        return `<button type="button" class="vmm-tick ${m.role.toLowerCase()}${isBm ? " bookmarked" : ""}" data-turn-idx="${idx}" title="${escapeHtml(title)}" aria-label="${escapeHtml(title)}"></button>`;
      })
      .join("");

    mmEl.querySelectorAll(".vmm-tick").forEach((tick) => {
      tick.addEventListener("click", () => {
        const idx = tick.getAttribute("data-turn-idx");
        if (state.viewerBookmarksOnly) {
          state.viewerBookmarksOnly = false;
          renderChatViewerBody();
        }
        const target = bodyEl.querySelector(`.viewer-msg[data-turn-idx="${idx}"]`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          target.classList.remove("viewer-pulse");
          void target.offsetWidth;
          target.classList.add("viewer-pulse");
          setTimeout(() => target.classList.remove("viewer-pulse"), 1200);
        }
      });
    });
    updateViewerMinimapActive();
  }
}

function openChatViewer(chat, bookmarksOnly = false) {
  state.activeViewerChat = chat;
  state.viewerBookmarksOnly = Boolean(bookmarksOnly);
  viewerChat = chat;
  document.getElementById("viewer-title").textContent = chat.title || t("untitledChat");
  document.getElementById("modal-viewer").setAttribute("lang", document.documentElement.lang);
  document.getElementById("viewer-meta").textContent = `${(chat.platform || "").toUpperCase()} · ${t("msgCount", { count: (chat.messages || []).length })}`;
  renderChatViewerBody();
  const dialog = document.getElementById("modal-viewer");
  if (!dialog.open) dialog.showModal();
  if (!bookmarksOnly && Array.isArray(chat.bookmarks) && chat.bookmarks.length > 0) {
    const firstBm = chat.bookmarks[0];
    const target = document.querySelector(`#viewer-body .viewer-msg[data-turn-idx="${firstBm}"]`);
    if (target) target.scrollIntoView({ block: "nearest" });
  }
}

document.getElementById("viewer-body").addEventListener("scroll", updateViewerMinimapActive, { passive: true });
document.getElementById("btn-viewer-bookmarks-filter").addEventListener("click", () => {
  state.viewerBookmarksOnly = !state.viewerBookmarksOnly;
  renderChatViewerBody();
});
document.getElementById("btn-viewer-minimap-toggle").addEventListener("click", (e) => {
  const mmEl = document.getElementById("viewer-minimap");
  if (!mmEl) return;
  mmEl.hidden = !mmEl.hidden;
  e.currentTarget.setAttribute("aria-pressed", String(!mmEl.hidden));
  if (!mmEl.hidden) updateViewerMinimapActive();
});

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

// ---------- Google Drive (AI Chat Box folder; drive.file scope) ----------
let viewerChat = null;

function driveErrorText(err) {
  if (err && /^zip_/.test(String(err.message))) return t("zipTooLarge");
  const code = err && err.code;
  if (code === "not_configured") return t("driveNotConfigured");
  if (code === "auth") return t("driveAuthFailed");
  if (code === "wrong_passphrase") return t("drivePassphraseWrong");
  if (code === "passphrase_short") return t("drivePassphraseShort");
  if (code === "bad_file") return t("invalidBackup");
  return t("driveError", { status: err && err.status ? err.status : "?" });
}

function driveStamp() {
  return new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
}

function selectedChats() {
  return [...bulkSelection].map((id) => state.chats[id]).filter(Boolean);
}

async function driveConnect() {
  try {
    await getDriveToken(true);
    state.settings = { ...state.settings, driveConnected: true };
    await chrome.storage.local.set({ settings: state.settings });
    renderDriveReminder();
    showStatus(t("driveConnected"));
    await driveRefreshBackups();
  } catch (err) {
    showStatus(driveErrorText(err));
  }
}

// Uploads chats as Markdown or ZIP. ZIP needs Pro, like the local ZIP export.
async function driveUploadChats(chats, format) {
  if (format === "zip" && !hasProAccess()) return openUpgradeModal(t("proFeatureExport"));
  if (chats.length === 0) return showStatus(t("driveNothingSelected"));
  showStatus(t("driveExporting"), 8000);
  let saved = 0;
  try {
    for (const chat of chats) {
      if (format === "md") {
        await uploadDriveFile(`${sanitizeFilename(chat.title)}_${chat.platform}_${driveStamp()}.md`, "text/markdown", chatToMarkdown(chat));
      } else {
        const { blob, filename } = await buildChatZip(chat);
        await uploadDriveFile(filename.replace(/\.zip$/, `_${driveStamp()}.zip`), "application/zip", blob);
      }
      saved++;
    }
    showStatus(t("driveSaved", { count: saved }));
    markExportCompleted();
  } catch (err) {
    showStatus(driveErrorText(err));
  }
}

async function driveBackupWorkspace() {
  const passphrase = document.getElementById("drive-passphrase").value;
  if (passphrase && passphrase.length < DRIVE_CONFIG.MIN_PASSPHRASE) return showStatus(t("drivePassphraseShort"));
  try {
    const text = JSON.stringify(buildWorkspaceBackupObject(), null, 2);
    const encrypted = passphrase ? await encryptBackupText(text, passphrase) : null;
    const name = `${DRIVE_CONFIG.BACKUP_PREFIX}${driveStamp()}${passphrase ? ".enc" : ""}.json`;
    const file = await uploadDriveFile(name, "application/json", encrypted || text);
    document.getElementById("drive-passphrase").value = "";
    state.settings = { ...state.settings, lastDriveBackupAt: Date.now(), driveConnected: true };
    await chrome.storage.local.set({ settings: state.settings });
    try { await pruneDriveBackups(); } catch (_) { /* retention is best-effort; the backup itself succeeded */ }
    renderStats();
    renderDriveReminder();
    showStatus(t("driveBackupSaved", { name: file.name || name }));
    driveRefreshBackups();
  } catch (err) {
    showStatus(driveErrorText(err));
  }
}

async function driveRefreshBackups() {
  const select = document.getElementById("drive-backup-select");
  try {
    const files = await listDriveBackups();
    select.innerHTML = files.length
      ? files.map((f) => `<option value="${escapeHtml(f.id)}">${escapeHtml(f.name)}</option>`).join("")
      : `<option value="">${escapeHtml(t("driveNoBackups"))}</option>`;
    document.getElementById("btn-drive-restore").disabled = files.length === 0;
  } catch (err) {
    const fallback = err instanceof DriveError && err.code === "not_configured"
      ? t("driveNotConfigured")
      : t("driveNoBackups");
    select.innerHTML = `<option value="">${escapeHtml(fallback)}</option>`;
    document.getElementById("btn-drive-restore").disabled = true;
    showStatus(driveErrorText(err));
  }
}

// Same validation and merge/replace rules as restoring from a file.
async function driveRestoreSelected() {
  const id = document.getElementById("drive-backup-select").value;
  if (!id) return;
  const passphrase = document.getElementById("drive-passphrase").value;
  try {
    let text = await downloadDriveFile(id);
    if (isEncryptedBackupText(text)) text = await decryptBackupText(text, passphrase);
    let clean = null;
    try {
      clean = sanitizeImport(JSON.parse(text));
    } catch (_) {
      clean = null;
    }
    const total = clean ? clean.folders.length + Object.keys(clean.chats).length + clean.prompts.length : 0;
    if (!clean || total === 0) return showStatus(t("invalidBackup"));
    const mode = document.querySelector('input[name="restore-mode"]:checked')?.value || "merge";
    await applyImportedBackup(clean, mode);
  } catch (err) {
    showStatus(driveErrorText(err));
  }
}

document.getElementById("btn-drive-backup").addEventListener("click", driveBackupWorkspace);
document.getElementById("btn-drive-refresh").addEventListener("click", driveRefreshBackups);
document.getElementById("btn-drive-restore").addEventListener("click", driveRestoreSelected);
document.getElementById("btn-viewer-drive-md").addEventListener("click", () => driveUploadChats(viewerChat ? [shareCopy(viewerChat)] : [], "md"));
document.getElementById("btn-viewer-drive-zip").addEventListener("click", () => driveUploadChats(viewerChat ? [shareCopy(viewerChat)] : [], "zip"));

// ---------- Filters panel and active-filter chips ----------
function activeFilterCount() {
  return (state.selectedPlatform !== "all" ? 1 : 0) + (getSortMode() !== "updated" ? 1 : 0);
}

function renderFilterUI() {
  const btn = document.getElementById("btn-filters");
  if (!btn) return;
  const n = activeFilterCount();
  const open = !document.getElementById("filters-panel").hidden;
  btn.textContent = n ? `${t("filtersBtn")} (${n})` : t("filtersBtn");
  btn.setAttribute("aria-expanded", String(open));
  const chips = document.getElementById("filter-chips");
  chips.innerHTML = "";
  const addChip = (label, onRemove) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "filter-chip";
    chip.textContent = `${label} ×`;
    chip.setAttribute("aria-label", t("ariaRemoveFilter", { name: label }));
    chip.addEventListener("click", onRemove);
    chips.appendChild(chip);
  };
  if (state.selectedPlatform !== "all") {
    const opt = document.querySelector(`#platform-filter option[value="${state.selectedPlatform}"]`);
    addChip(opt ? opt.textContent : state.selectedPlatform, () => {
      state.selectedPlatform = "all";
      document.getElementById("platform-filter").value = "all";
      renderChats();
    });
  }
  if (getSortMode() !== "updated") {
    const opt = document.querySelector(`#sort-select option[value="${getSortMode()}"]`);
    addChip(opt ? opt.textContent : getSortMode(), () => setSortMode("updated"));
  }
  const activeAi = getEffectiveActiveAi();
  if (activeAi) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "filter-chip filter-chip-ai";
    const label = t("autoSortChip", { platform: AI_PLATFORM_DISPLAY[activeAi] || activeAi });
    chip.textContent = `${label} ×`;
    chip.setAttribute("aria-label", t("ariaRemoveFilter", { name: label }));
    chip.addEventListener("click", async () => {
      state.settings = { ...state.settings, autoSortByActiveAi: false };
      const chk = document.getElementById("chk-auto-sort-ai");
      if (chk) chk.checked = false;
      await chrome.storage.local.set({ settings: state.settings });
      renderFolders();
      renderChats();
    });
    chips.appendChild(chip);
  }
  document.getElementById("btn-filters-clear").disabled = n === 0;
}

async function setSortMode(mode) {
  state.settings = { ...state.settings, sortBy: mode };
  document.getElementById("sort-select").value = mode;
  await chrome.storage.local.set({ settings: state.settings });
  renderChats();
}

function setFiltersOpen(open) {
  document.getElementById("filters-panel").hidden = !open;
  document.getElementById("btn-filters").setAttribute("aria-expanded", String(open));
  if (open) document.getElementById("platform-filter").focus();
}

document.getElementById("btn-filters").addEventListener("click", (e) => {
  e.stopPropagation();
  setFiltersOpen(document.getElementById("filters-panel").hidden);
  renderFilterUI();
});
document.getElementById("btn-filters-clear").addEventListener("click", async () => {
  state.selectedPlatform = "all";
  document.getElementById("platform-filter").value = "all";
  await setSortMode("updated");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !document.getElementById("filters-panel").hidden) {
    setFiltersOpen(false);
    renderFilterUI();
    document.getElementById("btn-filters").focus();
  }
});
document.addEventListener("click", (e) => {
  const panel = document.getElementById("filters-panel");
  if (panel.hidden || panel.contains(e.target) || e.target.closest("#btn-filters")) return;
  setFiltersOpen(false);
  renderFilterUI();
});

// Arrow keys move between chat titles (Home/End jump to the first/last chat).
document.getElementById("chat-list").addEventListener("keydown", (e) => {
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
  const titles = [...document.querySelectorAll("#chat-list .card .card-title")];
  const i = titles.indexOf(document.activeElement);
  if (i === -1) return;
  e.preventDefault();
  const next =
    e.key === "ArrowDown" ? Math.min(i + 1, titles.length - 1) :
    e.key === "ArrowUp" ? Math.max(i - 1, 0) :
    e.key === "Home" ? 0 : titles.length - 1;
  titles[next].focus();
  titles[next].closest(".card").scrollIntoView({ block: "nearest" });
});

// ---------- Bulk actions ----------
document.getElementById("btn-bulk-all").addEventListener("click", () => {
  const allSelected = bulkVisibleIds.length > 0 && bulkVisibleIds.every((id) => bulkSelection.has(id));
  bulkVisibleIds.forEach((id) => (allSelected ? bulkSelection.delete(id) : bulkSelection.add(id)));
  renderChats();
});
document.getElementById("btn-bulk-clear").addEventListener("click", () => {
  bulkSelection.clear();
  renderChats();
});
document.getElementById("btn-bulk-move").addEventListener("click", async () => {
  const ids = [...bulkSelection].filter((id) => state.chats[id]);
  if (ids.length === 0) return;
  const folderId = document.getElementById("bulk-folder").dataset.value || null;
  const previous = ids.map((id) => ({ id, folderId: state.chats[id].folderId || null }));
  ids.forEach((id) => { state.chats[id].folderId = folderId; });
  bulkSelection.clear();
  await saveState(["chats"]);
  renderAll();
  showUndo(t("bulkMoved", { count: ids.length }), async () => {
    previous.forEach((p) => { if (state.chats[p.id]) state.chats[p.id].folderId = p.folderId; });
    await saveState(["chats"]);
    renderAll();
  });
});
document.getElementById("btn-bulk-delete").addEventListener("click", async () => {
  const ids = [...bulkSelection].filter((id) => state.chats[id]);
  if (ids.length === 0) return;
  const snapshots = ids.map((id) => JSON.parse(JSON.stringify(state.chats[id])));
  ids.forEach((id) => delete state.chats[id]);
  bulkSelection.clear();
  await saveState(["chats"]);
  renderAll();
  showUndo(t("bulkDeleted", { count: snapshots.length }), async () => {
    snapshots.forEach((s) => { if (!state.chats[s.id]) state.chats[s.id] = s; });
    await saveState(["chats"]);
    renderAll();
  });
});
// Export: the selected chats are listed in a popup with every chat checked. The user unchecks any chat
// that was selected by mistake; only the checked chats are exported.
let exportPickerRows = [];
let exportPickerChecked = new Set();

function exportChatIdsAsJson(ids, redact = false) {
  const chats = {};
  let removed = 0;
  ids.forEach((id) => {
    if (!redact) { chats[id] = state.chats[id]; return; }
    const clean = AcoRedact.redactChat(state.chats[id]);
    removed += clean._redacted || 0;
    delete clean._redacted;
    chats[id] = clean;
  });
  const folderIds = new Set(ids.map((id) => state.chats[id].folderId).filter(Boolean));
  const payload = JSON.stringify(
    {
      version: chrome.runtime.getManifest().version,
      exportedAt: new Date().toISOString(),
      selectionOnly: true,
      folders: state.folders.filter((f) => folderIds.has(f.id)),
      chats,
      prompts: [],
      rules: [],
      chains: []
    },
    null,
    2
  );
  downloadBlobFile(payload, `aichatbox_selection_${ids.length}.json`, "application/json");
  showStatus(redact && removed > 0 ? `${t("exportedChats", { count: ids.length })} · ${t("redactCount", { count: removed })}` : t("exportedChats", { count: ids.length }));
}

// Number of sensitive items in one chat (title and messages). Used for row badges only.
function sensitiveCountFor(chat) {
  if (!chat || typeof AcoRedact === "undefined") return 0;
  const text = [chat.title || ""].concat((chat.messages || []).map((m) => m.content || "")).join("\n");
  return AcoRedact.findSensitive(text).length;
}

// Moves focus to the first checked chat that contains sensitive items. Rows are never hidden, so no
// checked chat can leave the export without being visible.
document.getElementById("btn-export-review").addEventListener("click", () => {
  const first = exportPickerRows.find((id) => exportPickerChecked.has(id) && sensitiveCountFor(state.chats[id]) > 0);
  if (!first) return showStatus(t("reviewNoneFlagged"));
  const row = document.querySelector(`#export-picker-list [data-row-id="${CSS.escape(first)}"]`);
  if (row) {
    row.querySelector("input[type=checkbox]").focus();
    if (typeof row.scrollIntoView === "function") row.scrollIntoView({ block: "nearest" });
  }
});

function renderExportPicker() {
  const list = document.getElementById("export-picker-list");
  let checkedSensitiveTotal = 0;
  list.innerHTML = exportPickerRows
    .map((id) => {
      const c = state.chats[id];
      if (!c) return "";
      const isChecked = exportPickerChecked.has(id);
      const checked = isChecked ? " checked" : "";
      const found = sensitiveCountFor(c);
      if (isChecked) checkedSensitiveTotal += found;
      const badge = found > 0 ? `<span class="export-picker-flag" title="${escapeHtml(t("rowSensitive", { count: found }))}">${escapeHtml(t("rowSensitive", { count: found }))}</span>` : "";
      return `<label class="export-picker-row" data-row-id="${escapeHtml(id)}"><input type="checkbox" data-export-id="${escapeHtml(id)}"${checked}><span class="export-picker-title">${escapeHtml(c.title || t("untitledChat"))}</span>${badge}<span class="muted">${escapeHtml(c.platform || "")}</span></label>`;
    })
    .join("");
  document.getElementById("export-picker-count").textContent = t("bulkSelected", { count: exportPickerChecked.size });
  document.getElementById("btn-export-picker-go").disabled = exportPickerChecked.size === 0;
  const reviewBtn = document.getElementById("btn-export-review");
  if (reviewBtn) reviewBtn.disabled = checkedSensitiveTotal === 0;
  const redactOn = document.getElementById("export-redact")?.checked;
  const countEl = document.getElementById("export-redact-count");
  if (countEl) countEl.textContent = redactOn && checkedSensitiveTotal > 0 ? t("redactCount", { count: checkedSensitiveTotal }) : "";
}

document.getElementById("btn-bulk-export").addEventListener("click", () => {
  openExportChecklist([...bulkSelection]);
});

document.getElementById("export-picker-list").addEventListener("change", (e) => {
  const id = e.target && e.target.dataset ? e.target.dataset.exportId : null;
  if (!id) return;
  if (e.target.checked) exportPickerChecked.add(id);
  else exportPickerChecked.delete(id);
  renderExportPicker();
});

document.getElementById("export-redact").addEventListener("change", renderExportPicker);

// Notes export: one Markdown note per checked chat (frontmatter, messages, links to related notes) plus an
// Index note, packed into a ZIP. Opens cleanly in Obsidian; redaction applies by default.
async function exportChatIdsAsNotes(ids, redact) {
  const chats = ids.map((id) => state.chats[id]);
  const folderPathById = Object.fromEntries(getOrderedFolderTree().map((n) => [n.folder.id, n.fullPath]));
  const out = AcoObsidian.buildNotes(chats, { folderPathById, redact, redactFn: AcoRedact.redactText });
  const zip = new MiniZipWriter();
  for (const f of out.files) await zip.addTextAsync(f.path, f.text);
  const blob = await zip.toBlobAsync();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ai-chat-box-notes-${new Date().toISOString().slice(0, 10)}.zip`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.getElementById("modal-export-picker").close();
  showStatus(t("notesExported", { count: chats.length }) + (out.redacted > 0 ? ` · ${t("redactCount", { count: out.redacted })}` : ""));
  markExportCompleted();
}

function buildPackFromIds(ids, redact) {
  const chats = ids.map((id) => state.chats[id]);
  const budget = Number(document.getElementById("pack-budget").value) || 16000;
  lastContextPack = AcoContextPack.buildContextPack(chats, budget, { redact, redactFn: AcoRedact.redactText });
  document.getElementById("pack-text").value = lastContextPack.text;
  document.getElementById("pack-estimate").textContent = t("packEstimate", { tokens: lastContextPack.tokens.toLocaleString(), budget: budget.toLocaleString() });
  document.getElementById("pack-trim").textContent = lastContextPack.omitted > 0 ? t("packTrimmed", { count: lastContextPack.omitted }) : "";
  document.getElementById("modal-export-picker").close();
  document.getElementById("modal-context-pack").showModal();
}

document.getElementById("btn-drive-connect").addEventListener("click", driveConnect);
document.getElementById("btn-drive-active-md").addEventListener("click", async () => {
  try {
    const data = await captureActiveTabChat();
    if (!data.messages.length) return showStatus(t("noMessagesFound"));
    await driveUploadChats([shareCopy(data)], "md");
  } catch (err) {
    showStatus(err.message);
  }
});
document.getElementById("btn-drive-active-zip").addEventListener("click", async () => {
  try {
    const data = await captureActiveTabChat();
    if (!data.messages.length) return showStatus(t("noMessagesFound"));
    await driveUploadChats([shareCopy(data)], "zip");
  } catch (err) {
    showStatus(err.message);
  }
});

// Bulk Drive buttons: the chats selected in the Chats tab go through the export checklist.
document.getElementById("btn-bulk-drive-md").addEventListener("click", () => openExportChecklist([...bulkSelection], "drive-md"));
document.getElementById("btn-bulk-drive-zip").addEventListener("click", () => openExportChecklist([...bulkSelection], "drive-zip"));

// Google Drive: the chats selected in the Chats tab are shown in the export checklist, where the user
// confirms them. The checklist applies redaction and Pro rules; nothing is uploaded until "Export".
document.getElementById("btn-drive-open-checklist").addEventListener("click", () => {
  if (bulkSelection.size > 0) {
    openExportChecklist([...bulkSelection], "drive-md");
    return;
  }
  const allIds = Object.values(state.chats || {})
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    .map((c) => c.id);
  if (allIds.length === 0) return showStatus(t("emptyChats"));
  openExportChecklist(allIds, "drive-md", false);
});

// A redacted copy of a chat for anything that leaves the device (files, Drive, handoff to another AI).
// Saving to the library does NOT use this, so stored chats keep their original text.
function shareCopy(chat) {
  if (!chat || typeof AcoRedact === "undefined") return chat;
  const clean = AcoRedact.redactChat(chat);
  delete clean._redacted;
  return clean;
}

// Clean copy of a chat for export: redacted when requested, the stored chat is never changed.
function chatForExport(id, redact) {
  if (!redact) return state.chats[id];
  const clean = AcoRedact.redactChat(state.chats[id]);
  delete clean._redacted;
  return clean;
}

function exportChatIdsAsMarkdown(ids, redact) {
  const chats = ids.map((id) => chatForExport(id, redact));
  const body = chats.map((c) => chatToMarkdown(c)).join("\n\n========================================\n\n");
  const md = `# AI Chat Export\n\nExported: ${new Date().toISOString()} (${chats.length} chats)\n\n${body}\n`;
  downloadBlobFile(md, `aichatbox_export_${chats.length}.md`, "text/markdown");
  showStatus(t("exportedChats", { count: chats.length }));
}

const EXPORT_FORMATS = ["json", "md", "notes", "pack", "drive-md", "drive-zip"];

// Remembers the last format chosen in the checklist, so the next export starts from it.
async function rememberExportFormat(format) {
  if (!EXPORT_FORMATS.includes(format) || state.settings.lastExportFormat === format) return;
  state.settings = { ...state.settings, lastExportFormat: format };
  await chrome.storage.local.set({ settings: state.settings });
}

function openExportChecklist(ids, format = null, precheckAll = true) {
  exportPickerRows = ids.filter((id) => state.chats[id]);
  if (exportPickerRows.length === 0) return false;
  const remembered = state.settings.lastExportFormat;
  const chosen = format || (EXPORT_FORMATS.includes(remembered) ? remembered : null);
  if (chosen) document.getElementById("export-format").value = chosen;
  syncExportFormatControls();
  exportPickerChecked = precheckAll ? new Set(exportPickerRows) : new Set();
  renderExportPicker();
  document.getElementById("modal-export-picker").showModal();
  return true;
}

// The checklist's format selector decides what is produced. Only checked chats are used.
function syncExportFormatControls() {
  const isPack = document.getElementById("export-format").value === "pack";
  document.getElementById("pack-budget").style.display = isPack ? "" : "none";
  document.getElementById("pack-size-wrap").style.display = isPack ? "" : "none";
}
document.getElementById("export-format").addEventListener("change", (e) => {
  syncExportFormatControls();
  rememberExportFormat(e.target.value);
});
syncExportFormatControls();

document.getElementById("btn-export-picker-go").addEventListener("click", async () => {
  const ids = exportPickerRows.filter((id) => exportPickerChecked.has(id) && state.chats[id]);
  if (ids.length === 0) return;
  const format = document.getElementById("export-format").value;
  const redact = document.getElementById("export-redact")?.checked === true;
  if (format === "json") {
    document.getElementById("modal-export-picker").close();
    exportChatIdsAsJson(ids, redact);
  } else if (format === "md") {
    document.getElementById("modal-export-picker").close();
    exportChatIdsAsMarkdown(ids, redact);
  } else if (format === "notes") {
    await exportChatIdsAsNotes(ids, redact);
  } else if (format === "pack") {
    buildPackFromIds(ids, redact);
  } else if (format === "drive-md" || format === "drive-zip") {
    document.getElementById("modal-export-picker").close();
    // Same redaction rules as local exports; Pro check for ZIP happens inside driveUploadChats.
    driveUploadChats(ids.map((id) => chatForExport(id, redact)), format === "drive-zip" ? "zip" : "md");
  }
});

// Folder export now uses the same checklist, so folder chats can be unchecked before export.
document.getElementById("btn-export-folder").addEventListener("click", () => {
  if (!hasProAccess()) return openUpgradeModal(t("proFeatureExport"));
  const items = getFilteredChats();
  if (items.length === 0) return showStatus(t("noChatsToExport"));
  openExportChecklist(items.map((c) => c.id));
});

// Context pack: the checked chats, oldest first, trimmed to the chosen size. Shown in a popup with Copy and Download.
let lastContextPack = null;

document.getElementById("btn-pack-copy").addEventListener("click", async () => {
  if (!lastContextPack) return;
  try {
    await navigator.clipboard.writeText(lastContextPack.text);
  } catch (_) {
    const area = document.getElementById("pack-text");
    area.select();
    document.execCommand("copy");
  }
  showStatus(t("packCopied"));
});

document.getElementById("btn-pack-download").addEventListener("click", () => {
  if (!lastContextPack) return;
  downloadBlobFile(lastContextPack.text, "context-pack.md", "text/markdown");
});

document.getElementById("btn-export-picker-all").addEventListener("click", () => {
  exportPickerChecked = new Set(exportPickerRows);
  renderExportPicker();
});

document.getElementById("btn-export-picker-none").addEventListener("click", () => {
  exportPickerChecked = new Set();
  renderExportPicker();
});


// ---------- Free-plan usage (shown only on the Free plan) ----------
function renderUsage() {
  const free = !hasProAccess();
  const folderNote = document.getElementById("folder-usage");
  const promptNote = document.getElementById("prompt-usage");
  if (folderNote) {
    folderNote.hidden = !free;
    if (free) folderNote.textContent = t("usageFolders", { count: state.folders.length, max: ACO_BILLING_CONFIG.FREE_LIMITS.maxFolders });
  }
  if (promptNote) {
    promptNote.hidden = !free;
    if (free) promptNote.textContent = t("usagePrompts", { count: state.prompts.length, max: ACO_BILLING_CONFIG.FREE_LIMITS.maxPrompts });
  }
}

document.getElementById("btn-undo").addEventListener("click", async () => {
  const action = undoAction;
  hideUndo();
  if (action) await action();
});

// ---------- Backup reminder ----------
const BACKUP_REMIND_AFTER_MS = 30 * 24 * 3600e3;
const BACKUP_SNOOZE_MS = 7 * 24 * 3600e3;

function renderBackupStatus() {
  const last = state.settings.lastLocalBackupAt || 0;
  const status = document.getElementById("backup-status");
  if (status) status.textContent = last ? t("backupStatusAgo", { when: formatRelativeDate(last) }) : t("backupStatusNever");
  const banner = document.getElementById("backup-reminder");
  if (!banner) return;
  const now = Date.now();
  const hasChats = Object.keys(state.chats).length > 0;
  const due = hasChats && (!last || now - last > BACKUP_REMIND_AFTER_MS) && now >= (state.settings.backupSnoozeUntil || 0);
  banner.hidden = !due;
  if (due) {
    document.getElementById("backup-reminder-text").textContent = last
      ? t("backupBannerText", { when: formatRelativeDate(last) })
      : t("backupBannerNever");
  }
}


document.getElementById("btn-backup-now").addEventListener("click", () => {
  activateTab(document.getElementById("tab-btn-export"));
  document.getElementById("btn-backup-json").focus();
});
document.getElementById("btn-backup-later").addEventListener("click", async () => {
  state.settings = { ...state.settings, backupSnoozeUntil: Date.now() + BACKUP_SNOOZE_MS };
  await chrome.storage.local.set({ settings: state.settings });
  renderBackupStatus();
  renderReviewPrompt();
});

// ---------- Import ChatGPT / Claude exports ----------
function importErrorKey(err) {
  const code = err && err.code;
  if (code === "no_conversations") return "importNoChats";
  if (code === "too_large") return "importTooLarge";
  return "importFailed";
}

document.getElementById("btn-import-file").addEventListener("click", () => document.getElementById("input-import-file").click());
document.getElementById("input-import-file").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  try {
    const parsed = await importReadExportFile(file);
    let imported = 0;
    let skipped = 0;
    const added = [];
    for (const chat of parsed.chats) {
      if (state.chats[chat.id]) { skipped++; continue; }
      state.chats[chat.id] = chat;
      added.push(chat.id);
      imported++;
    }
    await saveState(["chats"]);
    renderAll();
    showStatus(t("importDone", { imported, skipped }), 5000);
    // Only the chats this import added can be undone; chats that already existed are never touched.
    lastImportIds = added;
    const bar = document.getElementById("import-undo");
    if (added.length) {
      document.getElementById("import-undo-text").textContent = t("importDone", { imported, skipped });
      bar.hidden = false;
    }
  } catch (err) {
    showStatus(t(importErrorKey(err)), 5000);
  }
});

// Undo for the most recent import: removes exactly the chats that import added.
let lastImportIds = [];
document.getElementById("btn-import-undo").addEventListener("click", async () => {
  const ids = lastImportIds.filter((id) => state.chats[id]);
  ids.forEach((id) => { delete state.chats[id]; });
  lastImportIds = [];
  document.getElementById("import-undo").hidden = true;
  await saveState(["chats"]);
  renderAll();
  showStatus(t("importUndone", { count: ids.length }), 4000);
});

// ---------- Prompt packs: export and import standalone prompts and chains as one JSON file ----------
const PACK_TYPE = "aichatbox-prompt-pack";
const PACK_MAX_BYTES = 2 * 1024 * 1024;
const PACK_MAX_PROMPTS = 500;
const PACK_MAX_CHAINS = 200;

document.getElementById("btn-pack-export").addEventListener("click", () => {
  const pack = {
    type: PACK_TYPE,
    version: 1,
    exportedAt: new Date().toISOString(),
    prompts: state.prompts.map((p) => ({ title: p.title, category: p.category || "", content: p.content })),
    chains: state.chains.map((c) => ({ title: c.title, category: c.category || "", steps: [...c.steps] }))
  };
  downloadBlobFile(JSON.stringify(pack, null, 2), `aichatbox-prompts-${new Date().toISOString().slice(0, 10)}.json`, "application/json");
  showStatus(t("packExported", { prompts: pack.prompts.length, chains: pack.chains.length }));
});

document.getElementById("btn-pack-import").addEventListener("click", () => document.getElementById("input-pack-import").click());

// Reads a pack file. Anything that is not a valid pack is refused, and each field is cut to a safe length.
function parsePromptPack(text) {
  if (text.length > PACK_MAX_BYTES) throw new Error("pack_too_large");
  let data;
  try { data = JSON.parse(text); } catch (_) { throw new Error("pack_invalid"); }
  if (!data || data.type !== PACK_TYPE || data.version !== 1) throw new Error("pack_invalid");
  const prompts = (Array.isArray(data.prompts) ? data.prompts : []).slice(0, PACK_MAX_PROMPTS)
    .filter((p) => p && typeof p.title === "string" && typeof p.content === "string" && p.title.trim() && p.content.trim())
    .map((p) => ({ title: p.title.trim().slice(0, 200), category: typeof p.category === "string" ? p.category.slice(0, 100) : "", content: p.content.slice(0, 20000) }));
  const chains = (Array.isArray(data.chains) ? data.chains : []).slice(0, PACK_MAX_CHAINS)
    .filter((c) => c && typeof c.title === "string" && c.title.trim() && Array.isArray(c.steps))
    .map((c) => ({ title: c.title.trim().slice(0, 200), category: typeof c.category === "string" ? c.category.slice(0, 100) : "", steps: c.steps.map((x) => String(x || "").trim().slice(0, 20000)).filter(Boolean) }))
    .filter((c) => c.steps.length > 0);
  return { prompts, chains };
}

document.getElementById("input-pack-import").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  let pack;
  try {
    pack = parsePromptPack(await file.text());
  } catch (err) {
    return showStatus(t(err.message === "pack_too_large" ? "importTooLarge" : "packInvalid"), 5000);
  }
  // Skip anything already in the library (same title and text); ids are always new.
  const promptKeys = new Set(state.prompts.map((p) => `${p.title}\u0000${p.content}`));
  const chainKeys = new Set(state.chains.map((c) => `${c.title}\u0000${c.steps.join("\u0001")}`));
  const newPrompts = pack.prompts.filter((p) => !promptKeys.has(`${p.title}\u0000${p.content}`));
  const newChains = pack.chains.filter((c) => !chainKeys.has(`${c.title}\u0000${c.steps.join("\u0001")}`));
  const duplicates = pack.prompts.length - newPrompts.length + pack.chains.length - newChains.length;
  // Free plan: the same prompt limit as adding one by hand.
  let promptsToAdd = newPrompts;
  let capped = false;
  if (!hasProAccess()) {
    const room = Math.max(0, ACO_BILLING_CONFIG.FREE_LIMITS.maxPrompts - state.prompts.length);
    if (newPrompts.length > room) { promptsToAdd = newPrompts.slice(0, room); capped = true; }
  }
  const now = Date.now();
  promptsToAdd.forEach((p, i) => state.prompts.unshift({ id: `prompt_${now}_${i}`, ...p }));
  newChains.forEach((c, i) => state.chains.unshift({ id: `chain_${now}_${i}`, ...c }));
  await saveState(["prompts", "chains"]);
  renderAll();
  showStatus(t("packImported", { prompts: promptsToAdd.length, chains: newChains.length, skipped: duplicates + (newPrompts.length - promptsToAdd.length) }), 5000);
  if (capped) openUpgradeModal(t("limitPromptsReached"));
});

// Auto-save toggle: on by default. Turning it off stops automatic saving only; Index Chat still works.
document.getElementById("auto-save-toggle").addEventListener("change", async (e) => {
  state.settings = { ...state.settings, autoSave: e.target.checked };
  await chrome.storage.local.set({ settings: state.settings });
});

// ---------- Storage meter (text is never removed here; only saved media) ----------
function chatStorageBytes(chat) {
  return new Blob([JSON.stringify(chat)]).size;
}

function chatMediaBytes(chat) {
  return (chat.assets || []).reduce((n, a) => n + new Blob([JSON.stringify(a)]).size, 0);
}

async function renderStorageMeter() {
  const summary = document.getElementById("storage-summary");
  if (!summary) return;
  const rows = Object.values(state.chats).map((chat) => ({
    chat,
    bytes: chatStorageBytes(chat),
    media: chatMediaBytes(chat)
  }));
  const totalBytes = rows.reduce((n, r) => n + r.bytes, 0);
  const mediaBytes = rows.reduce((n, r) => n + r.media, 0);
  const used = await getLocalStorageBytes();
  summary.textContent = t("storageSummary", {
    chats: rows.length,
    used: formatBytes(used || totalBytes),
    media: formatBytes(mediaBytes)
  });
  const list = document.getElementById("storage-largest");
  const top = rows.sort((a, b) => b.bytes - a.bytes).slice(0, 5);
  list.classList.toggle("is-empty", top.length === 0);
  list.innerHTML = top.length
    ? top.map((r) => `<li>${escapeHtml(r.chat.title || t("untitledChat"))} · ${escapeHtml(formatBytes(r.bytes))}</li>`).join("")
    : `<li class="muted">${escapeHtml(t("storageNone"))}</li>`;
  document.getElementById("btn-clear-media").disabled = mediaBytes === 0;
}

document.getElementById("btn-clear-media").addEventListener("click", async () => {
  const before = Object.values(state.chats).reduce((n, c) => n + chatMediaBytes(c), 0);
  if (before === 0) return;
  if (!confirm(t("storageClearConfirm"))) return;
  Object.values(state.chats).forEach((c) => { c.assets = []; });
  await saveState(["chats"]);
  renderAll();
  showStatus(t("storageCleared", { size: formatBytes(before) }), 5000);
});

// ---------- First-run checklist (steps are detected from your data) ----------
function renderChecklist() {
  const box = document.getElementById("checklist");
  if (!box) return;
  const defaultFolderIds = new Set(["folder_work", "folder_coding", "folder_research"]);
  const hasUserFolder = state.folders.some((f) => !defaultFolderIds.has(f.id));
  const hasFiledChat = Object.values(state.chats).some((c) => Boolean(c && c.folderId));
  const done = {
    save: Object.keys(state.chats).length > 0,
    folder: hasUserFolder || hasFiledChat,
    backup: Boolean(state.settings.lastLocalBackupAt)
  };
  for (const [key, id] of [["save", "check-save"], ["folder", "check-folder"], ["backup", "check-backup"]]) {
    const li = document.getElementById(id);
    li.classList.toggle("done", done[key]);
    li.querySelector(".check-mark").textContent = done[key] ? "✓" : "○";
    li.querySelector("[data-state]").textContent = done[key] ? t("checklistDoneWord") : t("checklistTodoWord");
  }
  box.hidden = Boolean(state.settings.checklistDismissed) || (done.save && done.folder && done.backup);
}

document.getElementById("btn-checklist-dismiss").addEventListener("click", async () => {
  state.settings = { ...state.settings, checklistDismissed: true };
  await chrome.storage.local.set({ settings: state.settings });
  renderChecklist();
});

// ---------- Weekly Google Drive backup reminder (you enter the passphrase each time; nothing secret is stored) ----------
const DRIVE_REMIND_AFTER_MS = 7 * 24 * 3600e3;

function renderDriveReminder() {
  const banner = document.getElementById("drive-reminder");
  if (!banner) return;
  const now = Date.now();
  const last = state.settings.lastDriveBackupAt || 0;
  const due = Boolean(state.settings.driveConnected) &&
    Object.keys(state.chats).length > 0 &&
    (!last || now - last > DRIVE_REMIND_AFTER_MS) &&
    now >= (state.settings.driveReminderSnoozeUntil || 0);
  banner.hidden = !due;
}

document.getElementById("btn-drive-reminder-now").addEventListener("click", () => {
  activateTab(document.getElementById("tab-btn-export"));
  document.getElementById("drive-passphrase").focus();
});
document.getElementById("btn-drive-reminder-later").addEventListener("click", async () => {
  state.settings = { ...state.settings, driveReminderSnoozeUntil: Date.now() + DRIVE_REMIND_AFTER_MS };
  await chrome.storage.local.set({ settings: state.settings });
  renderDriveReminder();
});

// ---------- Non-intrusive Chrome Web Store review prompt (after 5 indexed chats or 1st export) ----------
const REVIEW_SNOOZE_MS = 14 * 24 * 3600e3;
const CWS_REVIEWS_URL = "https://chromewebstore.google.com/detail/dhhbildfmclbcfnoflnbiggfjiiidelb/reviews";

function renderReviewPrompt() {
  const banner = document.getElementById("review-prompt");
  if (!banner) return;
  const backupBanner = document.getElementById("backup-reminder");
  const driveBanner = document.getElementById("drive-reminder");
  const otherBannerOpen = (backupBanner && !backupBanner.hidden) || (driveBanner && !driveBanner.hidden);
  const qualified = Object.keys(state.chats || {}).length >= 5 || Boolean(state.settings.hasCompletedExport);
  const snoozed = Date.now() < (state.settings.reviewPromptSnoozeUntil || 0);
  const show = !otherBannerOpen && qualified && !state.settings.reviewPromptDismissed && !snoozed;
  banner.hidden = !show;
}

document.getElementById("btn-review-rate").addEventListener("click", async () => {
  state.settings = { ...state.settings, reviewPromptDismissed: true };
  await chrome.storage.local.set({ settings: state.settings });
  renderReviewPrompt();
  chrome.tabs.create({ url: CWS_REVIEWS_URL });
});

document.getElementById("btn-review-later").addEventListener("click", async () => {
  state.settings = { ...state.settings, reviewPromptSnoozeUntil: Date.now() + REVIEW_SNOOZE_MS };
  await chrome.storage.local.set({ settings: state.settings });
  renderReviewPrompt();
});

document.getElementById("btn-review-dismiss").addEventListener("click", async () => {
  state.settings = { ...state.settings, reviewPromptDismissed: true };
  await chrome.storage.local.set({ settings: state.settings });
  renderReviewPrompt();
});

function renderAll() {
  const autoSaveEl = document.getElementById("auto-save-toggle");
  if (autoSaveEl) autoSaveEl.checked = state.settings.autoSave !== false;
  renderDriveReminder();
  renderChecklist();
  renderStorageMeter();
  renderBackupStatus();
  renderFolders();
  renderChats();
  renderPrompts();
  renderChains();
  renderRules();
  renderStats();
  renderUsage();
}

function getFolderChatCounts() {
  const allChats = Object.values(state.chats || {});
  const validIds = new Set(state.folders.map((f) => f.id));
  const direct = new Map();
  let unsorted = 0;
  allChats.forEach((c) => {
    if (c && c.folderId && validIds.has(c.folderId)) {
      direct.set(c.folderId, (direct.get(c.folderId) || 0) + 1);
    } else {
      unsorted += 1;
    }
  });
  return { total: allChats.length, unsorted, direct };
}

function renderFolders() {
  const container = document.getElementById("folder-chips");
  container.innerHTML = "";
  const counts = getFolderChatCounts();
  const tree = getOrderedFolderTree();

  // 1. Top Quick-Filter Bar: All, Unsorted, + Whole-Tree Collapse/Expand Pill
  const quickRow = document.createElement("div");
  quickRow.className = "folder-quick-row";

  const makeQuickPill = (id, label, count, dotColor = null) => {
    const isActive = state.selectedFolder === id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip folder-quick-pill" + (isActive ? " active" : "");
    btn.setAttribute("aria-pressed", String(isActive));
    btn.innerHTML = `${dotColor ? `<span class="chip-dot" aria-hidden="true" style="background:${dotColor}"></span>` : ""}<span>${escapeHtml(label)}</span><span class="folder-count-badge">${count}</span>`;
    btn.addEventListener("click", () => {
      state.selectedFolder = id;
      renderFolders();
      renderChats();
    });
    return btn;
  };

  quickRow.appendChild(makeQuickPill("all", t("folderAll"), counts.total, null));
  quickRow.appendChild(makeQuickPill("unsorted", t("folderUnsorted"), counts.unsorted, "#64748b"));

  if (tree.length > 0) {
    const treeTogglePill = document.createElement("button");
    treeTogglePill.type = "button";
    treeTogglePill.className = "chip folder-tree-collapse-pill" + (state.folderTreeCollapsed ? " is-collapsed" : "");
    treeTogglePill.setAttribute("aria-expanded", String(!state.folderTreeCollapsed));
    treeTogglePill.setAttribute("aria-controls", "folder-tree-box");
    const activeFolderObj = state.folders.find((f) => f.id === state.selectedFolder);
    const activeSuffix = state.folderTreeCollapsed && activeFolderObj
      ? `: ${acoLocalizeFolderName(activeFolderObj, state.lang)}`
      : "";
    treeTogglePill.innerHTML = `<span class="folder-caret" aria-hidden="true">${state.folderTreeCollapsed ? "▸" : "▾"}</span><span>${escapeHtml(t("foldersPanelLabel") + activeSuffix)}</span><span class="folder-count-badge">${tree.length}</span>`;
    treeTogglePill.addEventListener("click", async () => {
      state.folderTreeCollapsed = !state.folderTreeCollapsed;
      renderFolders();
      state.settings = { ...state.settings, folderTreeCollapsed: state.folderTreeCollapsed };
      await saveState(["settings"]);
    });
    quickRow.appendChild(treeTogglePill);
  }

  container.appendChild(quickRow);

  // 2. Collapsible Hierarchical Indented Folder Tree
  if (tree.length === 0 || state.folderTreeCollapsed) return;

  const byId = new Map(state.folders.map((f) => [f.id, f]));
  const isHiddenByCollapsedAncestor = (folder) => {
    let pid = folder.parentId;
    const seen = new Set();
    while (pid && byId.has(pid) && !seen.has(pid)) {
      if (state.collapsedFolderIds.has(pid)) return true;
      seen.add(pid);
      pid = byId.get(pid).parentId;
    }
    return false;
  };

  const treeBox = document.createElement("div");
  treeBox.id = "folder-tree-box";
  treeBox.className = "folder-tree";
  treeBox.setAttribute("role", "tree");

  // Optional compact bar to Collapse All / Expand All nested branches in one click
  const parentIds = tree.filter((item) => item.hasChildren).map((item) => item.folder.id);
  if (parentIds.length > 0) {
    const allCollapsed = parentIds.every((id) => state.collapsedFolderIds.has(id));
    const headBar = document.createElement("div");
    headBar.className = "folder-tree-head";
    const headTitle = document.createElement("span");
    headTitle.className = "folder-tree-head-label";
    headTitle.textContent = t("foldersPanelLabel");
    const toggleAllBtn = document.createElement("button");
    toggleAllBtn.type = "button";
    toggleAllBtn.className = "folder-tree-all-btn";
    toggleAllBtn.textContent = allCollapsed ? "▸ +" : "▾ −";
    toggleAllBtn.title = t(allCollapsed ? "expandAllSubfolders" : "collapseAllSubfolders");
    toggleAllBtn.setAttribute("aria-label", toggleAllBtn.title);
    toggleAllBtn.addEventListener("click", () => {
      if (allCollapsed) {
        state.collapsedFolderIds.clear();
      } else {
        parentIds.forEach((id) => state.collapsedFolderIds.add(id));
      }
      renderFolders();
    });
    headBar.appendChild(headTitle);
    headBar.appendChild(toggleAllBtn);
    treeBox.appendChild(headBar);
  }

  const activeAi = getEffectiveActiveAi();
  const aiDisplayName = activeAi ? (AI_PLATFORM_DISPLAY[activeAi] || activeAi) : "";

  tree.forEach(({ folder, depth, localName, fullPath, aiRelated, aiChatCount, hasChildren, isLastSibling, ancestorTrail }) => {
    if (isHiddenByCollapsedAncestor(folder)) return;

    const color = isHexColor(folder.color) ? folder.color : "#4f46e5";
    const isActive = state.selectedFolder === folder.id;
    const isCollapsed = state.collapsedFolderIds.has(folder.id);
    const directCount = counts.direct.get(folder.id) || 0;

    const row = document.createElement("div");
    row.className =
      "folder-tree-row" +
      (isActive ? " active" : "") +
      (depth > 0 ? " is-nested" : "") +
      (aiRelated && activeAi ? " is-ai-boosted" : "");
    row.setAttribute("role", "treeitem");
    row.setAttribute("aria-level", String(depth + 1));
    row.setAttribute("aria-selected", String(isActive));
    if (hasChildren) row.setAttribute("aria-expanded", String(!isCollapsed));

    // Tree guide rails for nested depths
    if (depth > 0) {
      const guides = document.createElement("span");
      guides.className = "folder-tree-guides";
      guides.setAttribute("aria-hidden", "true");
      for (let d = 0; d < depth - 1; d++) {
        const seg = document.createElement("span");
        seg.className = "tree-guide-seg" + (ancestorTrail[d] ? " has-line" : "");
        guides.appendChild(seg);
      }
      const elbow = document.createElement("span");
      elbow.className = "tree-guide-elbow" + (isLastSibling ? " is-last" : "");
      guides.appendChild(elbow);
      row.appendChild(guides);
    }

    // Expand / Collapse disclosure toggle
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "folder-tree-toggle" + (hasChildren ? "" : " is-leaf");
    toggle.tabIndex = hasChildren ? 0 : -1;
    toggle.setAttribute("aria-hidden", String(!hasChildren));
    toggle.textContent = hasChildren ? (isCollapsed ? "▸" : "▾") : "•";
    if (hasChildren) {
      toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        if (state.collapsedFolderIds.has(folder.id)) state.collapsedFolderIds.delete(folder.id);
        else state.collapsedFolderIds.add(folder.id);
        renderFolders();
      });
    }
    row.appendChild(toggle);

    // Main folder select button (clicking an already-selected parent folder also toggles its subtree)
    const mainBtn = document.createElement("button");
    mainBtn.type = "button";
    mainBtn.className = "folder-tree-btn";
    mainBtn.setAttribute("aria-pressed", String(isActive));
    let tip = fullPath;
    if (aiRelated && activeAi) {
      const boostHint = t("ariaFolderAiBoost", { platform: aiDisplayName, count: aiChatCount });
      tip = tip ? `${tip} · ${boostHint}` : boostHint;
    }
    mainBtn.title = tip;
    mainBtn.innerHTML = `<span class="chip-dot" aria-hidden="true" style="background:${color}"></span><span class="folder-tree-name">${escapeHtml(localName)}</span><span class="folder-count-badge">${directCount}</span>`;
    mainBtn.addEventListener("click", () => {
      if (state.selectedFolder === folder.id && hasChildren) {
        if (state.collapsedFolderIds.has(folder.id)) state.collapsedFolderIds.delete(folder.id);
        else state.collapsedFolderIds.add(folder.id);
        renderFolders();
        return;
      }
      state.selectedFolder = folder.id;
      renderFolders();
      renderChats();
    });
    row.appendChild(mainBtn);

    // Quick "+ Subfolder" button on each folder row
    const addSubBtn = document.createElement("button");
    addSubBtn.type = "button";
    addSubBtn.className = "folder-tree-act folder-tree-add";
    addSubBtn.title = `+ ${localName}`;
    addSubBtn.setAttribute("aria-label", `+ ${localName}`);
    addSubBtn.textContent = "+";
    addSubBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!hasProAccess()) {
        openUpgradeModal(t("proFeatureSubfolders"));
        return;
      }
      state.collapsedFolderIds.delete(folder.id);
      document.getElementById("folder-name-input").value = "";
      const parentSel = document.getElementById("folder-parent-input");
      setupFolderTreeDropdown(parentSel, {
        selectedId: folder.id,
        emptyLabel: t("topLevelFolder"),
        ariaLabel: t("parentFolder"),
        disabled: false
      });
      document.getElementById("modal-folder").showModal();
      setTimeout(() => document.getElementById("folder-name-input").focus(), 30);
    });
    row.appendChild(addSubBtn);

    // Delete folder button
    const del = document.createElement("button");
    del.type = "button";
    del.className = "folder-tree-act folder-tree-del";
    del.setAttribute("aria-label", t("ariaDeleteFolder", { name: localName }));
    del.title = t("ariaDeleteFolder", { name: localName });
    del.textContent = "×";
    del.addEventListener("click", async (e) => {
      e.stopPropagation();
      const idx = state.folders.findIndex((f) => f.id === folder.id);
      const snapshot = { ...state.folders[idx] };
      const affectedChats = Object.values(state.chats).filter((c) => c.folderId === folder.id).map((c) => c.id);
      const childFolderIds = state.folders.filter((f) => f.parentId === folder.id).map((f) => f.id);
      const nextParent = snapshot.parentId || null;

      state.folders = state.folders
        .filter((f) => f.id !== folder.id)
        .map((f) => (f.parentId === folder.id ? { ...f, parentId: nextParent } : f));
      affectedChats.forEach((cid) => { state.chats[cid].folderId = nextParent; });
      if (state.selectedFolder === folder.id) state.selectedFolder = "all";
      await saveState(["folders", "chats"]);
      renderAll();

      showUndo(t("undoFolderDeleted"), async () => {
        if (!state.folders.some((f) => f.id === snapshot.id)) {
          state.folders.splice(Math.min(idx < 0 ? state.folders.length : idx, state.folders.length), 0, snapshot);
        }
        state.folders = state.folders.map((f) => (childFolderIds.includes(f.id) ? { ...f, parentId: snapshot.id } : f));
        affectedChats.forEach((cid) => {
          if (state.chats[cid] && state.chats[cid].folderId === nextParent) state.chats[cid].folderId = snapshot.id;
        });
        await saveState(["folders", "chats"]);
        renderAll();
      });
    });
    row.appendChild(del);

    treeBox.appendChild(row);
  });

  container.appendChild(treeBox);
}

// "2 hours ago", "yesterday", or the short date for anything older than a week.
function relativeLocale() {
  const base = state.lang === "zh_CN" ? "zh-CN" : state.lang === "pt_BR" ? "pt-BR" : state.lang;
  return base + "-u-nu-latn";
}
function formatChatDateTime(ms) {
  try {
    return new Date(ms).toLocaleString(relativeLocale(), { dateStyle: "medium", timeStyle: "short" });
  } catch (_) {
    return new Date(ms).toISOString();
  }
}
function formatRelativeDate(ms) {
  const diff = ms - Date.now();
  const abs = Math.abs(diff);
  if (abs >= 7 * 24 * 3600e3) return formatChatDate(ms);
  let rtf;
  try {
    rtf = new Intl.RelativeTimeFormat(relativeLocale(), { numeric: "auto" });
  } catch (_) {
    return formatChatDate(ms);
  }
  if (abs < 60e3) return rtf.format(0, "second");
  if (abs < 3600e3) return rtf.format(Math.round(diff / 60e3), "minute");
  if (abs < 24 * 3600e3) return rtf.format(Math.round(diff / 3600e3), "hour");
  return rtf.format(Math.round(diff / (24 * 3600e3)), "day");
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

// Multi-select state (in memory only). Chats are selected with the checkbox on each card.
const bulkSelection = new Set();
let bulkVisibleIds = [];

// Only the first CHAT_PAGE_SIZE matching chats are built as cards; "Show more" adds the next page.
// Filtering and search still run over every chat, so counts and "select all" stay accurate.
const CHAT_PAGE_SIZE = 100;
let chatRenderLimit = CHAT_PAGE_SIZE;
let chatListKey = "";
let focusChatAfterMore = -1;

function renderChats() {
  renderFilterUI();
  const container = document.getElementById("chat-list");
  const parsed = parseSearchQuery(state.chatQuery);
  const items = getFilteredChats();
  const key = JSON.stringify([state.chatQuery, state.selectedPlatform, getSortMode(), state.selectedFolder]);
  if (key !== chatListKey) {
    chatListKey = key;
    chatRenderLimit = CHAT_PAGE_SIZE;
  }
  const visible = items.slice(0, chatRenderLimit);
  bulkVisibleIds = items.map((c) => c.id);
  for (const id of [...bulkSelection]) if (!state.chats[id]) bulkSelection.delete(id);

  if (items.length === 0) {
    container.innerHTML = `<div class="empty-state">${escapeHtml(t("emptyChats"))}</div>`;
    updateBulkBar();
    return;
  }

  container.innerHTML = "";
  visible.forEach((chat) => {
    const card = document.createElement("div");
    card.className = "card";
    card.classList.toggle("selected", bulkSelection.has(chat.id));
    card.innerHTML = `
      <div class="card-header">
        <label class="card-check"><input type="checkbox" data-select="${escapeHtml(chat.id)}" aria-label="${escapeHtml(t("ariaSelectChat", { title: chat.title }))}" ${bulkSelection.has(chat.id) ? "checked" : ""}></label>
        <button type="button" class="card-title" data-action="view">${chat.pinned ? '<span aria-hidden="true">★ </span>' : ""}${escapeHtml(chat.title)}</button>
        ${(Array.isArray(chat.bookmarks) && chat.bookmarks.length > 0) ? `<button type="button" class="badge badge-bm" data-action="view-bookmarks" aria-label="${escapeHtml(t("ariaCardBookmarks", { count: chat.bookmarks.length }))}" title="${escapeHtml(t("ariaCardBookmarks", { count: chat.bookmarks.length }))}">★ ${chat.bookmarks.length}</button>` : ""}
        <span class="badge badge-${safePlatform(chat.platform)}">${safePlatform(chat.platform)}</span>
      </div>
      <div class="snippet">${getHighlightedSnippet(chat, parsed.words)}</div>
      <div class="card-stamp">${escapeHtml(t("msgCount", { count: (chat.messages || []).length }))}${chat.updatedAt ? " · " + `<time datetime="${new Date(chat.updatedAt).toISOString()}" title="${escapeHtml(formatChatDateTime(chat.updatedAt))}">${escapeHtml(formatRelativeDate(chat.updatedAt))}</time>` : ""}</div>
      <div class="card-meta">
        <div data-action="folder"></div>
        <button type="button" class="btn btn-secondary btn-xs" data-action="view">${escapeHtml(t("read"))}</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="handoff" aria-label="${escapeHtml(t("ariaHandoffChat", { title: chat.title }))}" title="${escapeHtml(t("handoffTitle"))}">⇄</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="open" aria-label="${escapeHtml(t("ariaOpenLive", { title: chat.title }))}">↗</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="pin" aria-pressed="${Boolean(chat.pinned)}">${escapeHtml(chat.pinned ? t("unpin") : t("pin"))}</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="md" aria-label="${escapeHtml(t("ariaExportMd", { title: chat.title }))}">.MD</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="pdf" aria-label="${escapeHtml(t("ariaExportPdf", { title: chat.title }))}">PDF</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="zip" aria-label="${escapeHtml(t("ariaExportZip", { title: chat.title }))}">ZIP</button>
        <button type="button" class="btn btn-danger btn-xs" data-action="delete" aria-label="${escapeHtml(t("ariaDeleteChat", { title: chat.title }))}">${escapeHtml(t("del"))}</button>
      </div>
    `;

    card.querySelectorAll('[data-action="view"]').forEach((el) => el.addEventListener("click", () => openChatViewer(chat, false)));
    const bmBadge = card.querySelector('[data-action="view-bookmarks"]');
    if (bmBadge) bmBadge.addEventListener("click", () => openChatViewer(chat, true));
    const selBox = card.querySelector("[data-select]");
    selBox.addEventListener("change", () => {
      if (selBox.checked) bulkSelection.add(chat.id);
      else bulkSelection.delete(chat.id);
      card.classList.toggle("selected", selBox.checked);
      updateBulkBar();
    });
    card.querySelector('[data-action="handoff"]').addEventListener("click", () => openHandoffModal(chat));
    card.querySelector('[data-action="open"]').addEventListener("click", () => { if (chat.url) chrome.tabs.create({ url: chat.url }); });
    setupFolderTreeDropdown(card.querySelector('[data-action="folder"]'), {
      selectedId: chat.folderId || "",
      emptyLabel: t("noFolder"),
      ariaLabel: t("ariaFolderFor", { title: chat.title }),
      onChange: async (nextFolderId) => {
        state.chats[chat.id].folderId = nextFolderId || null;
        await saveState(["chats"]);
        renderFolders();
        renderChats();
      }
    });
    card.querySelector('[data-action="pin"]').addEventListener("click", async () => {
      state.chats[chat.id].pinned = !state.chats[chat.id].pinned;
      await saveState(["chats"]);
      renderChats();
    });
    card.querySelector('[data-action="md"]').addEventListener("click", () => exportChatAsMarkdown(shareCopy(chat)));
    card.querySelector('[data-action="pdf"]').addEventListener("click", () => exportChatAsPDF(shareCopy(chat)));
    card.querySelector('[data-action="zip"]').addEventListener("click", () => exportChatAsZip(shareCopy(chat)));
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
  if (items.length > visible.length) {
    const more = document.createElement("button");
    more.type = "button";
    more.id = "btn-chat-more";
    more.className = "btn btn-secondary btn-sm chat-more";
    more.textContent = t("chatShowMore", { shown: visible.length, total: items.length });
    more.addEventListener("click", () => {
      focusChatAfterMore = chatRenderLimit;
      chatRenderLimit += CHAT_PAGE_SIZE;
      renderChats();
    });
    container.appendChild(more);
  }
  if (focusChatAfterMore >= 0) {
    const first = container.querySelectorAll(".card .card-title")[focusChatAfterMore];
    focusChatAfterMore = -1;
    if (first) first.focus();
  }
  updateBulkBar();
}


function updateBulkBar() {
  const bar = document.getElementById("bulk-bar");
  if (!bar) return;
  const n = bulkSelection.size;
  bar.hidden = bulkVisibleIds.length === 0;
  document.getElementById("bulk-count").textContent = t("bulkSelected", { count: n });
  const sel = document.getElementById("bulk-folder");
  const current = sel.dataset.value || "";
  const validCurrent = state.folders.some((f) => f.id === current) ? current : "";
  setupFolderTreeDropdown(sel, {
    selectedId: validCurrent,
    emptyLabel: t("noFolder"),
    ariaLabel: t("bulkMoveAria")
  });
  ["btn-bulk-move", "btn-bulk-export", "btn-bulk-drive-md", "btn-bulk-drive-zip", "btn-bulk-delete", "btn-bulk-clear"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.disabled = n === 0;
  });
  document.getElementById("btn-bulk-all").setAttribute(
    "aria-pressed",
    String(bulkVisibleIds.length > 0 && bulkVisibleIds.every((id) => bulkSelection.has(id)))
  );
}

function extractVariables(template) {
  const matches = [...template.matchAll(/\{\{([^}]+)\}\}/g)];
  return [...new Set(matches.map((m) => m[1].trim()))];
}

// Variables already used in saved prompts, offered as one-click chips in the prompt editor.
function renderVariableChips() {
  const box = document.getElementById("variable-chips");
  if (!box) return;
  const names = [...new Set(state.prompts.flatMap((p) => extractVariables(p.content || "")))].sort();
  box.innerHTML = "";
  names.forEach((name) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "filter-chip";
    chip.textContent = `{{${name}}}`;
    chip.setAttribute("aria-label", t("ariaInsertVariable", { name }));
    chip.addEventListener("click", () => insertVariableAtCursor(name));
    box.appendChild(chip);
  });
}

function insertVariableAtCursor(name) {
  const area = document.getElementById("prompt-content-input");
  const token = `{{${name}}}`;
  const start = area.selectionStart ?? area.value.length;
  const end = area.selectionEnd ?? start;
  area.value = area.value.slice(0, start) + token + area.value.slice(end);
  area.focus();
  const caret = start + token.length;
  area.setSelectionRange(caret, caret);
}

document.getElementById("btn-insert-variable").addEventListener("click", () => {
  const input = document.getElementById("variable-name-input");
  const name = input.value.trim();
  if (!/^[A-Za-z][A-Za-z0-9_-]{0,39}$/.test(name)) return showStatus(t("variableNameInvalid"));
  insertVariableAtCursor(name);
  input.value = "";
});

function renderPrompts() {
  renderVariableChips();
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
  state.activeVariableChain = null;
  state.activeVariablePrompt = prompt;
  document.getElementById("modal-vars-title").textContent = prompt.title;
  document.getElementById("variables-fields").innerHTML = vars
    .map((v) => `<label class="field"><span>${escapeHtml(variableLabel(v))}</span><textarea rows="2" data-var="${escapeHtml(v)}"></textarea></label>`)
    .join("");
  document.getElementById("modal-variables").showModal();
  { const firstVar = document.querySelector("#variables-fields input, #variables-fields textarea"); if (firstVar) firstVar.focus(); }
}

// Readable field label: "option_a" -> "Option a". The variable name itself is unchanged.
function variableLabel(name) {
  const spaced = String(name).replace(/[_-]+/g, " ").trim();
  return spaced ? spaced.charAt(0).toUpperCase() + spaced.slice(1) : name;
}

// Fills the prompt. An empty field keeps its {{name}} placeholder, so nothing silently disappears.
function buildFilledPrompt() {
  let text = state.activeVariablePrompt.content;
  document.querySelectorAll("#variables-fields [data-var]").forEach((input) => {
    const value = input.value.trim();
    if (value) text = text.split(`{{${input.getAttribute("data-var")}}}`).join(value);
  });
  return text;
}

function emptyVariableNames() {
  return Array.from(document.querySelectorAll("#variables-fields [data-var]"))
    .filter((input) => !input.value.trim())
    .map((input) => input.getAttribute("data-var"));
}

function formatBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

function formatReportTimestamp(ms, emptyKey = "reportNever") {
  if (!ms) return t(emptyKey);
  return `${formatRelativeDate(ms)} (${formatChatDateTime(ms)})`;
}

async function getLocalStorageBytes() {
  try {
    if (chrome.storage && chrome.storage.local && typeof chrome.storage.local.getBytesInUse === "function") {
      return await new Promise((resolve) => chrome.storage.local.getBytesInUse(null, (b) => resolve(b || 0)));
    }
  } catch (_) {}
  return new Blob([JSON.stringify(buildWorkspaceBackupObject())]).size;
}

function getPlanLimitSummaryText() {
  const status = computeLicenseStatus(state.billing);
  const fCount = state.folders.length;
  const pCount = state.prompts.length;
  if (status.state === "pro") {
    return `${t("proBadge")} · ${fCount} ${t("statFolders")}, ${pCount} ${t("statPrompts")}`;
  }
  if (status.state === "trial") {
    const rem = formatRemainingTime(status.remainingMs, state.lang);
    return t("trialBanner", { time: rem });
  }
  return `${fCount}/${ACO_BILLING_CONFIG.FREE_LIMITS.maxFolders} ${t("statFolders")} · ${pCount}/${ACO_BILLING_CONFIG.FREE_LIMITS.maxPrompts} ${t("statPrompts")}`;
}

function renderStats() {
  const chatsCount = Object.keys(state.chats).length;
  const foldersCount = state.folders.length;
  const promptsCount = state.prompts.length;
  document.getElementById("stats-summary").innerHTML = `
    <div class="stat-item"><div class="stat-num">${chatsCount}</div><div class="stat-label">${escapeHtml(t("statChats"))}</div></div>
    <div class="stat-item"><div class="stat-num">${foldersCount}</div><div class="stat-label">${escapeHtml(t("statFolders"))}</div></div>
    <div class="stat-item"><div class="stat-num">${promptsCount}</div><div class="stat-label">${escapeHtml(t("statPrompts"))}</div></div>
  `;
  const quickEl = document.getElementById("stats-quick-meta");
  if (quickEl) {
    const lastLocal = state.settings.lastLocalBackupAt || 0;
    const lastDrive = state.settings.lastDriveBackupAt || 0;
    const latestBackup = Math.max(lastLocal, lastDrive);
    const backupVal = latestBackup ? formatRelativeDate(latestBackup) : t("reportNever");
    const backupTitle = latestBackup ? formatChatDateTime(latestBackup) : t("reportNever");
    quickEl.innerHTML = `
      <div class="report-kv-row">
        <span class="report-kv-key">${escapeHtml(t("reportLastBackup"))}</span>
        <span class="report-kv-val" title="${escapeHtml(backupTitle)}">${escapeHtml(backupVal)}</span>
      </div>
      <div class="report-kv-row">
        <span class="report-kv-key">${escapeHtml(t("reportPlanLabel"))}</span>
        <span class="report-kv-val">${escapeHtml(getPlanLimitSummaryText())}</span>
      </div>
    `;
  }
}

async function computeWorkspaceReportData() {
  const chatList = Object.values(state.chats || {});
  const totalChats = chatList.length;
  let totalMessages = 0;
  let totalMedia = 0;
  let totalBookmarkedMsgs = 0;
  let pinnedChats = 0;
  let unsortedChats = 0;
  let latestChatAt = 0;
  let earliestChatAt = Infinity;

  const validFolderIds = new Set(state.folders.map((f) => f.id));
  const folderCounts = new Map(state.folders.map((f) => [f.id, 0]));
  const platformIds = ["chatgpt", "claude", "gemini", "grok", "copilot", "perplexity", "deepseek", "mistral", "poe"];
  const platformLabels = {
    chatgpt: "ChatGPT",
    claude: "Claude",
    gemini: "Gemini",
    grok: "Grok",
    copilot: "Copilot",
    perplexity: "Perplexity",
    deepseek: "DeepSeek",
    mistral: "Mistral",
    poe: "Poe"
  };
  const platformStats = {};
  platformIds.forEach((p) => {
    platformStats[p] = { id: p, label: platformLabels[p], chats: 0, messages: 0 };
  });

  chatList.forEach((c) => {
    const msgs = Array.isArray(c.messages) ? c.messages.length : 0;
    const assets = Array.isArray(c.assets) ? c.assets.length : 0;
    totalMessages += msgs;
    totalMedia += assets;
    if (Array.isArray(c.bookmarks)) totalBookmarkedMsgs += c.bookmarks.length;
    if (c.pinned) pinnedChats++;
    if (c.folderId && validFolderIds.has(c.folderId)) {
      folderCounts.set(c.folderId, (folderCounts.get(c.folderId) || 0) + 1);
    } else {
      unsortedChats++;
    }
    const upd = Number(c.updatedAt || c.createdAt || 0);
    const crt = Number(c.createdAt || c.updatedAt || 0);
    if (upd > latestChatAt) latestChatAt = upd;
    if (crt > 0 && crt < earliestChatAt) earliestChatAt = crt;

    if (platformStats[c.platform]) {
      platformStats[c.platform].chats++;
      platformStats[c.platform].messages += msgs;
    }
  });

  const status = computeLicenseStatus(state.billing);
  const proActive = status.hasProAccess;
  const maxFolders = ACO_BILLING_CONFIG.FREE_LIMITS.maxFolders;
  const maxPrompts = ACO_BILLING_CONFIG.FREE_LIMITS.maxPrompts;
  const activeRules = state.rules.filter((r) => r && r.enabled).length;
  const storageBytes = await getLocalStorageBytes();

  let planName = t("freePlanBanner");
  if (status.state === "pro") {
    planName = `${t("proBadge")} (${status.plan === "monthly" ? t("planMonthly") : t("planYearly")})`;
  } else if (status.state === "trial") {
    planName = t("trialBanner", { time: formatRemainingTime(status.remainingMs, state.lang) });
  }

  const orderedFolders = typeof getOrderedFolderTree === "function"
    ? getOrderedFolderTree()
    : state.folders.map((f) => ({ node: f, depth: 0, path: f.name }));
  const folderBreakdown = orderedFolders.map((entry) => {
    const folder = entry.node || entry.folder;
    return {
      id: folder.id,
      name: entry.path || folder.name,
      color: folder.color,
      count: folderCounts.get(folder.id) || 0
    };
  });

  return {
    generatedAt: Date.now(),
    planName,
    planState: status.state,
    proActive,
    foldersUsed: state.folders.length,
    foldersMax: proActive ? null : maxFolders,
    promptsUsed: state.prompts.length,
    promptsMax: proActive ? null : maxPrompts,
    activeRules,
    totalRules: state.rules.length,
    totalChains: state.chains.length,
    driveConfigured: typeof driveIsConfigured === "function" && driveIsConfigured(),
    totalChats,
    totalMessages,
    avgMessages: totalChats > 0 ? (totalMessages / totalChats).toFixed(1) : "0",
    pinnedChats,
    unsortedChats,
    totalMedia,
    totalBookmarkedMsgs,
    storageBytes,
    storageFormatted: formatBytes(storageBytes),
    lastLocalBackupAt: state.settings.lastLocalBackupAt || null,
    lastDriveBackupAt: state.settings.lastDriveBackupAt || null,
    lastRestoreAt: state.settings.lastRestoreAt || null,
    latestChatAt: latestChatAt || null,
    earliestChatAt: earliestChatAt !== Infinity ? earliestChatAt : null,
    platforms: platformIds.map((id) => ({
      ...platformStats[id],
      pct: totalChats > 0 ? Math.round((platformStats[id].chats / totalChats) * 100) : 0
    })),
    folders: folderBreakdown
  };
}

async function openFullReportModal() {
  const r = await computeWorkspaceReportData();
  const body = document.getElementById("report-body");

  const folderQuotaText = r.foldersMax === null
    ? `${r.foldersUsed} / ${t("reportUnlimited")}`
    : `${r.foldersUsed} / ${r.foldersMax}`;
  const promptQuotaText = r.promptsMax === null
    ? `${r.promptsUsed} / ${t("reportUnlimited")}`
    : `${r.promptsUsed} / ${r.promptsMax}`;

  const folderPct = r.foldersMax ? Math.min(100, Math.round((r.foldersUsed / r.foldersMax) * 100)) : 0;
  const promptPct = r.promptsMax ? Math.min(100, Math.round((r.promptsUsed / r.promptsMax) * 100)) : 0;

  const platformRowsHtml = r.platforms
    .map(
      (p) => `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span><strong>${escapeHtml(p.label)}</strong></span>
          <span class="muted">${p.chats} (${p.pct}%) · ${escapeHtml(t("msgCount", { count: p.messages }))}</span>
        </div>
        <div class="report-bar-track"><div class="report-bar-fill" style="width:${p.pct}%"></div></div>
      </div>`
    )
    .join("");

  const folderRowsHtml = r.folders
    .map(
      (f) => `
      <div class="report-kv-row">
        <span class="report-kv-key">${escapeHtml(f.name)}</span>
        <span class="report-kv-val">${f.count}</span>
      </div>`
    )
    .join("");

  body.innerHTML = `
    <section class="report-section">
      <h4 class="report-section-title">${escapeHtml(t("reportSecPlan"))}</h4>
      <div class="report-kv-list">
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportPlanLabel"))}</span>
          <span class="report-kv-val">${escapeHtml(r.planName)}</span>
        </div>
        <div class="report-meter">
          <div class="report-kv-row">
            <span class="report-kv-key">${escapeHtml(t("reportFoldersUsage"))}</span>
            <span class="report-kv-val">${escapeHtml(folderQuotaText)}</span>
          </div>
          ${r.foldersMax ? `<div class="report-meter-track"><div class="report-meter-fill ${folderPct >= 100 ? "warn" : ""}" style="width:${folderPct}%"></div></div>` : ""}
        </div>
        <div class="report-meter">
          <div class="report-kv-row">
            <span class="report-kv-key">${escapeHtml(t("reportPromptsUsage"))}</span>
            <span class="report-kv-val">${escapeHtml(promptQuotaText)}</span>
          </div>
          ${r.promptsMax ? `<div class="report-meter-track"><div class="report-meter-fill ${promptPct >= 100 ? "warn" : ""}" style="width:${promptPct}%"></div></div>` : ""}
        </div>
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportSubfolders"))}</span>
          <span class="report-kv-val">${escapeHtml(r.proActive ? t("reportIncluded") : t("reportProOnly"))}</span>
        </div>
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportAutoRules"))}</span>
          <span class="report-kv-val">${escapeHtml(r.proActive ? t("reportActiveOfTotal", { active: r.activeRules, total: r.totalRules }) : t("reportProOnly"))}</span>
        </div>
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportChains"))}</span>
          <span class="report-kv-val">${escapeHtml(r.proActive ? String(r.totalChains) : t("reportProOnly"))}</span>
        </div>
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportDriveStatus"))}</span>
          <span class="report-kv-val">${escapeHtml(r.driveConfigured ? t("reportConfigured") : t("reportNotConfigured"))}</span>
        </div>
      </div>
    </section>

    <section class="report-section">
      <h4 class="report-section-title">${escapeHtml(t("reportSecOverview"))}</h4>
      <div class="report-kpi-grid">
        <div class="report-kpi">
          <div class="report-kpi-val">${r.totalChats}</div>
          <div class="report-kpi-lbl">${escapeHtml(t("reportSavedChats"))}</div>
        </div>
        <div class="report-kpi">
          <div class="report-kpi-val">${r.totalMessages}</div>
          <div class="report-kpi-lbl">${escapeHtml(t("reportTotalMessages"))}</div>
        </div>
        <div class="report-kpi">
          <div class="report-kpi-val">${escapeHtml(r.storageFormatted)}</div>
          <div class="report-kpi-lbl">${escapeHtml(t("reportStorageUsed"))}</div>
        </div>
        <div class="report-kpi">
          <div class="report-kpi-val">${r.totalMedia}</div>
          <div class="report-kpi-lbl">${escapeHtml(t("reportMediaCount"))}</div>
        </div>
      </div>
      <div class="report-kv-list" style="margin-top:8px;">
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportAvgMessages"))}</span>
          <span class="report-kv-val">${escapeHtml(r.avgMessages)}</span>
        </div>
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportPinnedChats"))}</span>
          <span class="report-kv-val">${r.pinnedChats}</span>
        </div>
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportBookmarkedMsgs"))}</span>
          <span class="report-kv-val">${r.totalBookmarkedMsgs}</span>
        </div>
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportUnsortedChats"))}</span>
          <span class="report-kv-val">${r.unsortedChats}</span>
        </div>
      </div>
    </section>

    <section class="report-section">
      <h4 class="report-section-title">${escapeHtml(t("reportSecBackup"))}</h4>
      <div class="report-kv-list">
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportLastLocalBackup"))}</span>
          <span class="report-kv-val">${escapeHtml(formatReportTimestamp(r.lastLocalBackupAt, "reportNever"))}</span>
        </div>
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportLastDriveBackup"))}</span>
          <span class="report-kv-val">${escapeHtml(formatReportTimestamp(r.lastDriveBackupAt, "reportNever"))}</span>
        </div>
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportLastRestore"))}</span>
          <span class="report-kv-val">${escapeHtml(formatReportTimestamp(r.lastRestoreAt, "reportNone"))}</span>
        </div>
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportLatestChat"))}</span>
          <span class="report-kv-val">${escapeHtml(formatReportTimestamp(r.latestChatAt, "reportNone"))}</span>
        </div>
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportEarliestChat"))}</span>
          <span class="report-kv-val">${escapeHtml(formatReportTimestamp(r.earliestChatAt, "reportNone"))}</span>
        </div>
      </div>
    </section>

    <section class="report-section">
      <h4 class="report-section-title">${escapeHtml(t("reportSecPlatforms"))}</h4>
      ${platformRowsHtml}
    </section>

    <section class="report-section">
      <h4 class="report-section-title">${escapeHtml(t("reportSecFolders"))}</h4>
      <div class="report-kv-list">
        ${folderRowsHtml}
        <div class="report-kv-row">
          <span class="report-kv-key">${escapeHtml(t("reportUnsortedChats"))}</span>
          <span class="report-kv-val">${r.unsortedChats}</span>
        </div>
      </div>
    </section>

    <div class="report-footer-note">${escapeHtml(t("reportGeneratedAt"))}: ${escapeHtml(formatChatDateTime(r.generatedAt))}</div>
  `;

  document.getElementById("modal-report").showModal();
}

async function buildWorkspaceReportMarkdown() {
  const r = await computeWorkspaceReportData();
  const folderQuotaText = r.foldersMax === null
    ? `${r.foldersUsed} / ${t("reportUnlimited")}`
    : `${r.foldersUsed} / ${r.foldersMax}`;
  const promptQuotaText = r.promptsMax === null
    ? `${r.promptsUsed} / ${t("reportUnlimited")}`
    : `${r.promptsUsed} / ${r.promptsMax}`;

  const lines = [
    `# ${t("appTitle")} — ${t("reportTitle")}`,
    `_${t("reportGeneratedAt")}: ${formatChatDateTime(r.generatedAt)}_`,
    "",
    `## ${t("reportSecPlan")}`,
    `- **${t("reportPlanLabel")}:** ${r.planName}`,
    `- **${t("reportFoldersUsage")}:** ${folderQuotaText}`,
    `- **${t("reportPromptsUsage")}:** ${promptQuotaText}`,
    `- **${t("reportSubfolders")}:** ${r.proActive ? t("reportIncluded") : t("reportProOnly")}`,
    `- **${t("reportAutoRules")}:** ${r.proActive ? t("reportActiveOfTotal", { active: r.activeRules, total: r.totalRules }) : t("reportProOnly")}`,
    `- **${t("reportChains")}:** ${r.proActive ? r.totalChains : t("reportProOnly")}`,
    `- **${t("reportDriveStatus")}:** ${r.driveConfigured ? t("reportConfigured") : t("reportNotConfigured")}`,
    "",
    `## ${t("reportSecOverview")}`,
    `- **${t("reportSavedChats")}:** ${r.totalChats}`,
    `- **${t("reportTotalMessages")}:** ${r.totalMessages}`,
    `- **${t("reportAvgMessages")}:** ${r.avgMessages}`,
    `- **${t("reportPinnedChats")}:** ${r.pinnedChats}`,
    `- **${t("reportUnsortedChats")}:** ${r.unsortedChats}`,
    `- **${t("reportMediaCount")}:** ${r.totalMedia}`,
    `- **${t("reportBookmarkedMsgs")}:** ${r.totalBookmarkedMsgs}`,
    `- **${t("reportStorageUsed")}:** ${r.storageFormatted}`,
    "",
    `## ${t("reportSecBackup")}`,
    `- **${t("reportLastLocalBackup")}:** ${formatReportTimestamp(r.lastLocalBackupAt, "reportNever")}`,
    `- **${t("reportLastDriveBackup")}:** ${formatReportTimestamp(r.lastDriveBackupAt, "reportNever")}`,
    `- **${t("reportLastRestore")}:** ${formatReportTimestamp(r.lastRestoreAt, "reportNone")}`,
    `- **${t("reportLatestChat")}:** ${formatReportTimestamp(r.latestChatAt, "reportNone")}`,
    `- **${t("reportEarliestChat")}:** ${formatReportTimestamp(r.earliestChatAt, "reportNone")}`,
    "",
    `## ${t("reportSecPlatforms")}`,
    ...r.platforms.map((p) => `- **${p.label}:** ${p.chats} (${p.pct}%) · ${t("msgCount", { count: p.messages })}`),
    "",
    `## ${t("reportSecFolders")}`,
    ...r.folders.map((f) => `- **${f.name}:** ${f.count}`),
    `- **${t("reportUnsortedChats")}:** ${r.unsortedChats}`
  ];
  return lines.join("\n");
}

async function printWorkspaceReport() {
  const md = await buildWorkspaceReportMarkdown();
  const win = window.open("", "_blank");
  if (!win) {
    showStatus(t("popupBlocked"));
    return;
  }
  const dir = (ACO_TRANSLATIONS[state.lang] || ACO_TRANSLATIONS.en).dir || "ltr";
  win.document.write(`<!DOCTYPE html>
<html dir="${dir}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(t("appTitle"))} — ${escapeHtml(t("reportTitle"))}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; max-width: 760px; margin: 28px auto; padding: 0 20px; line-height: 1.55; }
    h1 { font-size: 20px; margin: 0 0 4px; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.04em; color: #4338ca; margin: 18px 0 6px; }
    ul { margin: 4px 0 12px; padding-inline-start: 20px; }
    li { margin-bottom: 4px; font-size: 13px; }
    p { font-size: 12px; color: #475569; margin: 4px 0 12px; }
  </style>
</head>
<body>${renderMessageHtml(md)}</body>
</html>`);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 250);
}

function buildWorkspaceBackupObject() {
  return {
    version: "1.9.5",
    folders: state.folders,
    chats: state.chats,
    prompts: state.prompts,
    rules: state.rules,
    chains: state.chains,
    exportedAt: new Date().toISOString()
  };
}

async function exportWorkspaceBackup(recordTimestamp = true) {
  const payload = JSON.stringify(buildWorkspaceBackupObject(), null, 2);
  downloadBlobFile(payload, `aichatbox-backup-${Date.now()}.json`, "application/json");
  if (recordTimestamp) {
    state.settings = { ...state.settings, lastLocalBackupAt: Date.now() };
    await chrome.storage.local.set({ settings: state.settings });
    renderStats();
    renderBackupStatus();
  }
  showStatus(t("backupDownloaded"));
}

function openInPanelHelp() {
  document.getElementById("modal-help").showModal();
}

document.getElementById("btn-open-help").addEventListener("click", openInPanelHelp);

document.getElementById("btn-help-open-tab").addEventListener("click", () => {
  chrome.tabs.create({ url: chrome.runtime.getURL("help.html") });
});

const THEME_ORDER = ["system", "light", "dark"];
const THEME_ICONS = { system: "◐", light: "☀", dark: "☾" };
const THEME_LABEL_KEYS = { system: "themeSystem", light: "themeLight", dark: "themeDark" };

function syncThemeControls(pref = "system") {
  const mode = THEME_ORDER.includes(pref) ? pref : "system";
  acoApplyTheme(mode);
  const toggleBtn = document.getElementById("btn-theme-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = THEME_ICONS[mode];
    const label = `${t("ariaTheme")}: ${t(THEME_LABEL_KEYS[mode])}`;
    toggleBtn.setAttribute("aria-label", label);
    toggleBtn.setAttribute("title", label);
  }
}

document.getElementById("btn-theme-toggle").addEventListener("click", async () => {
  const cur = state.settings.theme || "system";
  const next = THEME_ORDER[(THEME_ORDER.indexOf(cur) + 1) % THEME_ORDER.length];
  state.settings = { ...state.settings, theme: next };
  await chrome.storage.local.set({ settings: state.settings });
  syncThemeControls(next);
});

// When the Theme setting is System, follow the operating system as it changes.
try {
  window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
    if ((state.settings.theme || "system") === "system") syncThemeControls("system");
  });
} catch (_) {}

document.getElementById("lang-select").addEventListener("change", async (e) => {
  state.lang = e.target.value;
  state.settings = { ...state.settings, language: state.lang };
  await chrome.storage.local.set({ settings: state.settings });
  applyTranslations();
  syncThemeControls(state.settings.theme || "system");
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

document.getElementById("btn-modal-sub-monthly").addEventListener("click", () => openCheckout("monthly"));
document.getElementById("btn-modal-sub-yearly").addEventListener("click", () => openCheckout("yearly"));

document.getElementById("btn-modal-activate").addEventListener("click", () =>
  handleActivateKey("modal-key-input", "modal-upgrade-error", "modal-upgrade")
);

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

const autoSortAiCheckbox = document.getElementById("chk-auto-sort-ai");
if (autoSortAiCheckbox) {
  autoSortAiCheckbox.addEventListener("change", async (e) => {
    state.settings = { ...state.settings, autoSortByActiveAi: Boolean(e.target.checked) };
    await chrome.storage.local.set({ settings: state.settings });
    if (e.target.checked) await syncActiveAiPlatform(false);
    renderFolders();
    renderChats();
  });
}

// Re-sort chats & folders live whenever the user switches browser tabs or navigates to another AI
try {
  chrome.tabs.onActivated.addListener(() => {
    syncActiveAiPlatform(true);
  });
  chrome.tabs.onUpdated.addListener((_tabId, changeInfo, tab) => {
    if (tab && tab.active && (changeInfo.url || changeInfo.status === "complete")) {
      syncActiveAiPlatform(true);
    }
  });
  chrome.windows.onFocusChanged.addListener((windowId) => {
    if (windowId !== chrome.windows.WINDOW_ID_NONE) {
      syncActiveAiPlatform(true);
    }
  });
} catch (_) {}
document.getElementById("prompt-search").addEventListener("input", (e) => { state.promptQuery = e.target.value; renderPrompts(); renderChains(); });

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
        showStatus(saveFailureText(res, t));
      }
    });
  } catch (err) {
    showStatus(err.message);
  }
});


document.getElementById("btn-viewer-open-url").addEventListener("click", () => {
  if (state.activeViewerChat && state.activeViewerChat.url) chrome.tabs.create({ url: state.activeViewerChat.url });
});
document.getElementById("btn-viewer-md").addEventListener("click", () => {
  if (state.activeViewerChat) exportChatAsMarkdown(shareCopy(state.activeViewerChat));
});
document.getElementById("btn-viewer-pdf").addEventListener("click", () => {
  if (state.activeViewerChat) exportChatAsPDF(shareCopy(state.activeViewerChat));
});
document.getElementById("btn-viewer-zip").addEventListener("click", () => {
  if (state.activeViewerChat) exportChatAsZip(shareCopy(state.activeViewerChat));
});

const HANDOFF_PLATFORM_NAMES = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  gemini: "Gemini",
  grok: "Grok",
  copilot: "Copilot",
  perplexity: "Perplexity",
  deepseek: "DeepSeek",
  mistral: "Mistral",
  poe: "Poe"
};

function selectHandoffMessages(chat, mode = "full") {
  const msgs = Array.isArray(chat.messages) ? chat.messages : [];
  if (mode !== "recent" || msgs.length <= 7) return msgs;
  return [msgs[0], ...msgs.slice(-6)];
}

function buildCrossModelHandoffPrompt(chat, mode = "full", customGoal = "") {
  const sourceName = HANDOFF_PLATFORM_NAMES[chat.platform] || String(chat.platform || "AI").toUpperCase();
  const title = (chat.title || t("untitledChat")).trim();
  const chosen = selectHandoffMessages(chat, mode);
  const transcript = chosen
    .map((m) => {
      const cleanBody = (m.content || "")
        .replace(/^#{1,6}\s*(You said|Gemini said)\s*/i, "")
        .trim();
      return `### ${m.role}\n${cleanBody}`;
    })
    .join("\n\n");

  const goal = (customGoal || "").trim() || t("handoffDefaultGoal");
  return [
    `I am continuing a conversation originally held on ${sourceName} titled "${title}".`,
    "",
    "--- Conversation Context ---",
    transcript,
    "--- End of Context ---",
    "",
    goal
  ].join("\n");
}

function refreshHandoffPreview() {
  const chat = state.activeHandoffChat;
  if (!chat) return;
  const target = document.getElementById("handoff-target-select").value;
  const mode = document.getElementById("handoff-mode-select").value;
  const goal = document.getElementById("handoff-instruction-input").value;
  const promptText = buildCrossModelHandoffPrompt(chat, mode, goal);
  const includedCount = selectHandoffMessages(chat, mode).length;

  document.getElementById("handoff-preview-text").value = promptText;
  document.getElementById("handoff-stats").textContent = t("handoffStats", {
    msgs: includedCount,
    chars: promptText.length.toLocaleString()
  });
  const targetLabel = HANDOFF_PLATFORM_NAMES[target] || target;
  document.getElementById("btn-handoff-launch").textContent = t("handoffLaunchBtn", { platform: targetLabel });
}

function openHandoffModal(chat) {
  chat = shareCopy(chat); // handoff sends the chat to another AI: always a redacted copy
  if (!chat || !Array.isArray(chat.messages) || chat.messages.length === 0) {
    return showStatus(t("noMessagesFound"));
  }
  state.activeHandoffChat = chat;
  const sourceName = HANDOFF_PLATFORM_NAMES[chat.platform] || String(chat.platform || "AI").toUpperCase();
  document.getElementById("handoff-source-meta").textContent = `${sourceName} · ${chat.title || t("untitledChat")}`;

  // Default to a different target platform so 1-click cross-model handoff is immediate
  const defaultTarget = chat.platform === "chatgpt" ? "claude" : "chatgpt";
  document.getElementById("handoff-target-select").value = defaultTarget;
  document.getElementById("handoff-mode-select").value = (chat.messages || []).length > 10 ? "recent" : "full";
  document.getElementById("handoff-instruction-input").value = "";

  refreshHandoffPreview();
  document.getElementById("modal-handoff").showModal();
}

document.getElementById("handoff-target-select").addEventListener("change", refreshHandoffPreview);
document.getElementById("handoff-mode-select").addEventListener("change", refreshHandoffPreview);
document.getElementById("handoff-instruction-input").addEventListener("input", refreshHandoffPreview);

document.getElementById("btn-handoff-copy").addEventListener("click", async () => {
  const text = document.getElementById("handoff-preview-text").value;
  if (!text.trim()) return;
  await navigator.clipboard.writeText(text);
  showStatus(t("handoffCopied"));
});

document.getElementById("btn-handoff-launch").addEventListener("click", async () => {
  const target = document.getElementById("handoff-target-select").value;
  const text = document.getElementById("handoff-preview-text").value;
  if (!text.trim()) return;
  const targetLabel = HANDOFF_PLATFORM_NAMES[target] || target;
  try {
    await navigator.clipboard.writeText(text);
  } catch (_) {}
  chrome.runtime.sendMessage({ type: "HANDOFF_TO_PLATFORM", payload: { platform: target, text } }, (res) => {
    if (res && res.ok) {
      document.getElementById("modal-handoff").close();
      showStatus(t("handoffLaunched", { platform: targetLabel }), 4500);
    }
  });
});

document.getElementById("btn-viewer-handoff").addEventListener("click", () => {
  if (!state.activeViewerChat) return;
  const chat = state.activeViewerChat;
  document.getElementById("modal-viewer").close();
  openHandoffModal(chat);
});

document.getElementById("btn-export-active-handoff").addEventListener("click", async () => {
  try {
    const data = await captureActiveTabChat();
    if (!data.messages.length) return showStatus(t("noMessagesFound"));
    openHandoffModal(shareCopy(data));
  } catch (err) {
    showStatus(err.message);
  }
});

document.getElementById("btn-new-folder").addEventListener("click", () => {
  if (!hasProAccess() && state.folders.length >= ACO_BILLING_CONFIG.FREE_LIMITS.maxFolders) {
    openUpgradeModal(t("limitFoldersReached"));
    return;
  }
  document.getElementById("folder-name-input").value = "";
  const parentSel = document.getElementById("folder-parent-input");
  if (hasProAccess()) {
    setupFolderTreeDropdown(parentSel, {
      selectedId: state.selectedFolder !== "all" && state.selectedFolder !== "unsorted" ? state.selectedFolder : "",
      emptyLabel: t("topLevelFolder"),
      ariaLabel: t("parentFolder"),
      disabled: false
    });
  } else {
    setupFolderTreeDropdown(parentSel, {
      selectedId: "",
      emptyLabel: t("topLevelFolder"),
      ariaLabel: t("parentFolder"),
      disabled: true,
      disabledText: `${t("topLevelFolder")} (${t("proFeatureSubfolders")})`
    });
  }
  document.getElementById("modal-folder").showModal();
});

document.getElementById("form-folder").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("folder-name-input").value.trim();
  const color = document.getElementById("folder-color-input").value;
  const parentId = document.getElementById("folder-parent-input").dataset.value || null;
  if (!name) return;
  state.folders.push({ id: "folder_" + Date.now(), name, color, parentId });
  await saveState(["folders"]);
  document.getElementById("modal-folder").close();
  renderAll();
});

document.getElementById("btn-new-prompt").addEventListener("click", () => {
  if (!hasProAccess() && state.prompts.length >= ACO_BILLING_CONFIG.FREE_LIMITS.maxPrompts) {
    openUpgradeModal(t("limitPromptsReached"));
    return;
  }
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
  if (state.activeVariableChain) {
    const values = {};
    document.querySelectorAll("#variables-fields [data-var]").forEach((input) => {
      values[input.getAttribute("data-var")] = input.value;
    });
    const chain = state.activeVariableChain;
    state.activeVariableChain = null;
    const emptyChainVars = Object.entries(values).filter(([, v]) => !String(v).trim()).map(([k]) => k);
    const filledSteps = chain.steps.map((step) => {
      let s = step;
      Object.entries(values).forEach(([k, v]) => {
        const value = String(v).trim();
        if (value) s = s.split(`{{${k}}}`).join(value);
      });
      return s;
    });
    if (emptyChainVars.length) showStatus(t("varsEmpty", { names: emptyChainVars.join(", ") }), 6000);
    document.getElementById("modal-variables").close();
    openChainRunner(chain.title, filledSteps);
    return;
  }
  const empty = emptyVariableNames();
  const filled = buildFilledPrompt();
  document.getElementById("modal-variables").close();
  if (empty.length) showStatus(t("varsEmpty", { names: empty.join(", ") }), 6000);
  dispatchPromptText(filled, "insert");
});

document.getElementById("btn-vars-copy").addEventListener("click", () => {
  if (state.activeVariableChain) {
    const values = {};
    document.querySelectorAll("#variables-fields [data-var]").forEach((input) => {
      values[input.getAttribute("data-var")] = input.value;
    });
    const chain = state.activeVariableChain;
    state.activeVariableChain = null;
    const joined = chain.steps
      .map((step, i) => {
        let s = step;
        Object.entries(values).forEach(([k, v]) => {
          s = s.split(`{{${k}}}`).join(v);
        });
        return `${t("chainStepHeader", { n: i + 1 })}\n${s}`;
      })
      .join("\n\n");
    document.getElementById("modal-variables").close();
    dispatchPromptText(joined, "copy");
    return;
  }
  const filled = buildFilledPrompt();
  document.getElementById("modal-variables").close();
  dispatchPromptText(filled, "copy");
});

document.getElementById("btn-export-active-md").addEventListener("click", async () => {
  try {
    const data = await captureActiveTabChat();
    if (!data.messages.length) return showStatus(t("noMessagesFound"));
    exportChatAsMarkdown(shareCopy(data));
  } catch (err) { showStatus(err.message); }
});

document.getElementById("btn-export-active-pdf").addEventListener("click", async () => {
  try {
    const data = await captureActiveTabChat();
    if (!data.messages.length) return showStatus(t("noMessagesFound"));
    exportChatAsPDF(shareCopy(data));
  } catch (err) { showStatus(err.message); }
});

document.getElementById("btn-export-active-zip").addEventListener("click", async () => {
  try {
    const data = await captureActiveTabChat();
    if (!data.messages.length) return showStatus(t("noMessagesFound"));
    await exportChatAsZip(shareCopy(data));
  } catch (err) { showStatus(err.message); }
});

document.getElementById("btn-backup-json").addEventListener("click", () => exportWorkspaceBackup(true));
document.getElementById("btn-open-report").addEventListener("click", openFullReportModal);
document.getElementById("btn-report-copy").addEventListener("click", async () => {
  const md = await buildWorkspaceReportMarkdown();
  await navigator.clipboard.writeText(md);
  showStatus(t("reportCopied"));
});
document.getElementById("btn-report-md").addEventListener("click", async () => {
  const md = await buildWorkspaceReportMarkdown();
  const stamp = new Date().toISOString().slice(0, 10);
  downloadBlobFile(md, `aichatbox-report-${stamp}.md`, "text/markdown;charset=utf-8");
});
document.getElementById("btn-report-print").addEventListener("click", printWorkspaceReport);

// Free-tier limits (folders/prompts) apply to restores too, not just to manual creation.
function applyFreeLimit(existingItems, incomingItems, max, replaceAll) {
  if (replaceAll) {
    return { kept: incomingItems.slice(0, max), skipped: Math.max(0, incomingItems.length - max) };
  }
  const existingIds = new Set(existingItems.map((x) => x.id));
  const room = Math.max(0, max - existingItems.length);
  const updates = incomingItems.filter((x) => existingIds.has(x.id));
  const newOnes = incomingItems.filter((x) => !existingIds.has(x.id));
  const kept = newOnes.slice(0, room);
  return { kept: [...kept, ...updates], skipped: newOnes.length - kept.length };
}

// Applies a validated backup (from a file or from Google Drive). Returns false if the user cancelled.
async function applyImportedBackup(clean, mode) {
  const limited = !hasProAccess();
  const maxFolders = ACO_BILLING_CONFIG.FREE_LIMITS.maxFolders;
  const maxPrompts = ACO_BILLING_CONFIG.FREE_LIMITS.maxPrompts;
  const isReplace = mode === "replace";
  if (isReplace && !confirm(t("confirmReplace"))) return;

  const folderPlan = limited
    ? applyFreeLimit(isReplace ? [] : state.folders, clean.folders, maxFolders, isReplace)
    : { kept: clean.folders, skipped: 0 };
  const promptPlan = limited
    ? applyFreeLimit(isReplace ? [] : state.prompts, clean.prompts, maxPrompts, isReplace)
    : { kept: clean.prompts, skipped: 0 };
  const limitSkipped = folderPlan.skipped + promptPlan.skipped;

  if (isReplace) {
    await exportWorkspaceBackup(false); // safety copy of the current data before anything is overwritten
    state.folders = folderPlan.kept;
    state.chats = clean.chats;
    state.prompts = promptPlan.kept;
    state.rules = clean.rules;
    state.chains = clean.chains;
  } else {
    const folderMap = new Map(state.folders.map((f) => [f.id, f]));
    folderPlan.kept.forEach((f) => folderMap.set(f.id, f));
    state.folders = Array.from(folderMap.values());

    const mergedChats = { ...state.chats };
    Object.entries(clean.chats).forEach(([id, incoming]) => {
      if (!mergedChats[id] || (incoming.updatedAt || 0) >= (mergedChats[id].updatedAt || 0)) {
        mergedChats[id] = incoming;
      }
    });
    state.chats = mergedChats;

    const promptMap = new Map(state.prompts.map((p) => [p.id, p]));
    promptPlan.kept.forEach((p) => promptMap.set(p.id, p));
    state.prompts = Array.from(promptMap.values());

    const ruleMap = new Map(state.rules.map((r) => [r.id, r]));
    clean.rules.forEach((r) => ruleMap.set(r.id, r));
    state.rules = Array.from(ruleMap.values());

    const chainMap = new Map(state.chains.map((c) => [c.id, c]));
    clean.chains.forEach((c) => chainMap.set(c.id, c));
    state.chains = Array.from(chainMap.values());
  }

  state.settings = { ...state.settings, lastRestoreAt: Date.now() };
  await saveState(["folders", "chats", "prompts", "rules", "chains", "settings"]);
  renderAll();
  let msg = t("restoreDone", {
    chats: Object.keys(clean.chats).length,
    folders: folderPlan.kept.length,
    prompts: promptPlan.kept.length
  });
  if (clean.skipped > 0) msg += " " + t("restoreSkipped", { count: clean.skipped });
  if (limitSkipped > 0) {
    msg += " " + t("restoreLimitSkipped", { count: limitSkipped, folders: maxFolders, prompts: maxPrompts });
  }
  showStatus(msg, 6000);
  return true;
}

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

  await applyImportedBackup(clean, mode);
});

setInterval(() => renderBillingState(), 60000);

// Debounced: auto-save writes chats every few seconds while the user is chatting.
let reloadTimer = null;
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(loadState, 400);
});


// =====================================================================
// v1.4.0 — Auto-Folder Keyword Rules & Prompt Chaining
// =====================================================================

function renderRules() {
  const folderSel = document.getElementById("rule-folder-input");
  if (folderSel) {
    const prev = folderSel.dataset.value || "";
    const tree = getOrderedFolderTree();
    const validPrev = tree.some((n) => n.folder.id === prev) ? prev : (tree[0] ? tree[0].folder.id : "");
    setupFolderTreeDropdown(folderSel, {
      selectedId: validPrev,
      emptyLabel: null,
      ariaLabel: t("ruleTargetFolder")
    });
  }
  const container = document.getElementById("rules-list");
  if (!container) return;

  if (!state.rules.length) {
    container.innerHTML = `<div class="empty-state">${escapeHtml(t("emptyRules"))}</div>`;
    return;
  }

  const folderPathById = Object.fromEntries(getOrderedFolderTree().map((n) => [n.folder.id, n.fullPath]));
  container.innerHTML = "";

  state.rules.forEach((rule) => {
    const card = document.createElement("div");
    card.className = "rule-card" + (rule.enabled ? "" : " rule-disabled");
    const targetName = folderPathById[rule.folderId] || t("noFolder");
    const platLabel = rule.platform === "all" ? t("allPlatforms") : rule.platform.toUpperCase();
    const pills = (rule.keywords || []).map((kw) => `<span class="kw-pill">${escapeHtml(kw)}</span>`).join("");

    card.innerHTML = `
      <div class="rule-top">
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:12px;font-weight:600;">
          <input type="checkbox" data-action="toggle" ${rule.enabled ? "checked" : ""} />
          <span>→ ${escapeHtml(targetName)}</span>
        </label>
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="badge badge-cat">${escapeHtml(platLabel)}</span>
          <button type="button" class="btn btn-danger btn-xs" data-action="delete">${escapeHtml(t("del"))}</button>
        </div>
      </div>
      <div class="rule-kw-list">${pills}</div>
    `;

    card.querySelector('[data-action="toggle"]').addEventListener("change", async (e) => {
      rule.enabled = e.target.checked;
      await saveState(["rules"]);
      renderRules();
    });

    card.querySelector('[data-action="delete"]').addEventListener("click", async () => {
      const idx = state.rules.findIndex((r) => r.id === rule.id);
      const snapshot = { ...rule, keywords: [...rule.keywords] };
      state.rules = state.rules.filter((r) => r.id !== rule.id);
      await saveState(["rules"]);
      renderRules();
      showUndo(t("undoRuleDeleted"), async () => {
        if (!state.rules.some((r) => r.id === snapshot.id)) {
          state.rules.splice(Math.min(idx < 0 ? state.rules.length : idx, state.rules.length), 0, snapshot);
        }
        await saveState(["rules"]);
        renderRules();
      });
    });

    container.appendChild(card);
  });
}

document.getElementById("btn-open-rules").addEventListener("click", () => {
  if (!hasProAccess()) return openUpgradeModal(t("proFeatureRules"));
  renderRules();
  document.getElementById("modal-rules").showModal();
});

// ---------- Rule preview: how many saved chats a rule would match, before it is saved ----------
function ruleKeywordsFrom(raw) {
  return String(raw || "").split(",").map((k) => k.trim().toLowerCase()).filter(Boolean);
}

function ruleMatchesChat(keywords, platform, chat) {
  if (platform && platform !== "all" && platform !== chat.platform) return false;
  const haystack = `${chat.title || ""}\n${getChatPlainText(chat)}`.toLowerCase();
  return keywords.some((kw) => haystack.includes(kw));
}

function previewRule(keywords, platform) {
  const matches = Object.values(state.chats).filter((chat) => ruleMatchesChat(keywords, platform, chat));
  return {
    total: matches.length,
    unsorted: matches.filter((c) => !c.folderId).length,
    examples: matches.slice(0, 3).map((c) => c.title || t("untitledChat"))
  };
}

function renderRulePreview() {
  const box = document.getElementById("rule-preview");
  if (!box) return;
  const keywords = ruleKeywordsFrom(document.getElementById("rule-keywords-input").value);
  if (keywords.length === 0) {
    box.hidden = true;
    return;
  }
  const platform = document.getElementById("rule-platform-input").value || "all";
  const r = previewRule(keywords, platform);
  box.hidden = false;
  if (r.total === 0) {
    box.textContent = t("ruleNoMatches");
    return;
  }
  box.textContent = [
    t("ruleMatchPreview", { total: r.total, unsorted: r.unsorted }),
    t("ruleMatchExamples", { titles: r.examples.join(" · ") })
  ].join(" ");
}

document.getElementById("rule-keywords-input").addEventListener("input", renderRulePreview);
document.getElementById("rule-platform-input").addEventListener("change", renderRulePreview);

document.getElementById("form-rule").addEventListener("submit", async (e) => {
  e.preventDefault();
  const kwRaw = document.getElementById("rule-keywords-input").value;
  const keywords = kwRaw.split(",").map((k) => k.trim()).filter(Boolean);
  const platform = document.getElementById("rule-platform-input").value || "all";
  const folderId = document.getElementById("rule-folder-input").dataset.value || "";
  if (!keywords.length || !folderId) return;

  state.rules.unshift({
    id: "rule_" + Date.now(),
    keywords,
    platform,
    folderId,
    enabled: true
  });
  document.getElementById("rule-keywords-input").value = "";
  await saveState(["rules"]);
  renderRulePreview();
  renderRules();
});

document.getElementById("btn-run-rules-now").addEventListener("click", async () => {
  const validFolderIds = new Set(state.folders.map((f) => f.id));
  let matchedCount = 0;

  Object.values(state.chats).forEach((chat) => {
    if (chat.folderId) return;
    const haystack = `${chat.title || ""}\n${getChatPlainText(chat)}`.toLowerCase();
    for (const rule of state.rules) {
      if (!rule.enabled || !validFolderIds.has(rule.folderId)) continue;
      if (rule.platform !== "all" && rule.platform !== chat.platform) continue;
      if ((rule.keywords || []).some((kw) => kw && haystack.includes(kw.toLowerCase()))) {
        chat.folderId = rule.folderId;
        matchedCount++;
        break;
      }
    }
  });

  if (matchedCount > 0) {
    await saveState(["chats"]);
    renderAll();
    showStatus(t("rulesApplied", { count: matchedCount }));
  } else {
    showStatus(t("rulesNoneMatched"));
  }
});

function switchPromptSubtab(subtab) {
  state.activePromptSubtab = subtab;
  const isChains = subtab === "chains";
  document.getElementById("subtab-btn-prompts").classList.toggle("active", !isChains);
  document.getElementById("subtab-btn-prompts").setAttribute("aria-selected", String(!isChains));
  document.getElementById("subtab-btn-chains").classList.toggle("active", isChains);
  document.getElementById("subtab-btn-chains").setAttribute("aria-selected", String(isChains));

  document.getElementById("prompt-list").hidden = isChains;
  document.getElementById("chain-list").hidden = !isChains;
  document.getElementById("btn-new-prompt").hidden = isChains;
  document.getElementById("btn-new-chain").hidden = !isChains;
}

document.getElementById("subtab-btn-prompts").addEventListener("click", () => switchPromptSubtab("prompts"));
document.getElementById("subtab-btn-chains").addEventListener("click", () => switchPromptSubtab("chains"));

function renderChains() {
  const container = document.getElementById("chain-list");
  if (!container) return;
  const q = state.promptQuery.trim().toLowerCase();
  const localizedChains = state.chains.map((raw) => (typeof acoLocalizeChain === "function" ? acoLocalizeChain(raw, state.lang) : raw));
  const items = localizedChains.filter((ch) => {
    if (!q) return true;
    return (
      ch.title.toLowerCase().includes(q) ||
      (ch.category || "").toLowerCase().includes(q) ||
      (ch.steps || []).some((s) => s.toLowerCase().includes(q))
    );
  });

  if (items.length === 0) {
    container.innerHTML = `<div class="empty-state">${escapeHtml(t("emptyChains"))}</div>`;
    return;
  }

  container.innerHTML = "";
  items.forEach((ch) => {
    const card = document.createElement("div");
    card.className = "card";
    const preview = (ch.steps || []).map((s, i) => `${i + 1}. ${s.replace(/\s+/g, " ").slice(0, 58)}`).join("\n");
    card.innerHTML = `
      <div class="card-header">
        <span class="card-title">${escapeHtml(ch.title)}</span>
        <div style="display:flex;gap:4px;align-items:center;">
          <span class="badge badge-cat">${escapeHtml(t("chainStepsCount", { count: (ch.steps || []).length }))}</span>
          ${ch.category ? `<span class="badge badge-cat">${escapeHtml(ch.category)}</span>` : ""}
        </div>
      </div>
      <div class="snippet">${escapeHtml(preview)}</div>
      <div class="card-meta">
        <button type="button" class="btn btn-primary btn-xs" data-action="run">${escapeHtml(t("runChain"))}</button>
        <button type="button" class="btn btn-secondary btn-xs" data-action="edit">${escapeHtml(t("edit"))}</button>
        <button type="button" class="btn btn-danger btn-xs" data-action="delete">${escapeHtml(t("del"))}</button>
      </div>
    `;

    card.querySelector('[data-action="run"]').addEventListener("click", () => startChainExecution(ch));
    card.querySelector('[data-action="edit"]').addEventListener("click", () => openChainEditor(ch));
    card.querySelector('[data-action="delete"]').addEventListener("click", async () => {
      const idx = state.chains.findIndex((x) => x.id === ch.id);
      const snapshot = { ...ch, steps: [...ch.steps] };
      state.chains = state.chains.filter((x) => x.id !== ch.id);
      await saveState(["chains"]);
      renderChains();
      showUndo(t("undoChainDeleted"), async () => {
        if (!state.chains.some((x) => x.id === snapshot.id)) {
          state.chains.splice(Math.min(idx < 0 ? state.chains.length : idx, state.chains.length), 0, snapshot);
        }
        await saveState(["chains"]);
        renderChains();
      });
    });

    container.appendChild(card);
  });
}

function addChainStepRow(initialText = "") {
  const editor = document.getElementById("chain-steps-editor");
  const row = document.createElement("div");
  row.className = "chain-step-row";
  const stepNum = editor.children.length + 1;
  row.innerHTML = `
    <div class="chain-step-row-header">
      <span class="step-label">#${stepNum}</span>
      <button type="button" class="btn btn-danger btn-xs" data-action="remove-step">${escapeHtml(t("del"))}</button>
    </div>
    <textarea rows="3" required></textarea>
  `;
  row.querySelector("textarea").value = initialText;
  row.querySelector('[data-action="remove-step"]').addEventListener("click", () => {
    if (editor.children.length <= 1) return;
    row.remove();
    Array.from(editor.children).forEach((el, i) => {
      const lbl = el.querySelector(".step-label");
      if (lbl) lbl.textContent = `#${i + 1}`;
    });
  });
  editor.appendChild(row);
}

function openChainEditor(chain = null) {
  const editor = document.getElementById("chain-steps-editor");
  editor.innerHTML = "";
  if (chain) {
    document.getElementById("modal-chain-title").textContent = t("editChain");
    document.getElementById("chain-id-input").value = chain.id;
    document.getElementById("chain-title-input").value = chain.title;
    document.getElementById("chain-category-input").value = chain.category || "";
    (chain.steps || [""]).forEach((s) => addChainStepRow(s));
  } else {
    document.getElementById("modal-chain-title").textContent = t("createChain");
    document.getElementById("chain-id-input").value = "";
    document.getElementById("chain-title-input").value = "";
    document.getElementById("chain-category-input").value = "";
    addChainStepRow("");
    addChainStepRow("");
  }
  document.getElementById("modal-chain").showModal();
}

document.getElementById("btn-new-chain").addEventListener("click", () => {
  if (!hasProAccess()) return openUpgradeModal(t("proFeatureChains"));
  openChainEditor(null);
});
document.getElementById("btn-add-chain-step").addEventListener("click", () => addChainStepRow(""));

document.getElementById("form-chain").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("chain-id-input").value;
  const title = document.getElementById("chain-title-input").value.trim();
  const category = document.getElementById("chain-category-input").value.trim();
  const steps = Array.from(document.querySelectorAll("#chain-steps-editor textarea"))
    .map((ta) => ta.value.trim())
    .filter(Boolean);
  if (!title || steps.length === 0) return;

  if (id) {
    const idx = state.chains.findIndex((c) => c.id === id);
    if (idx !== -1) state.chains[idx] = { id, title, category, steps, customized: true };
  } else {
    state.chains.unshift({ id: "chain_" + Date.now(), title, category, steps });
  }
  await saveState(["chains"]);
  document.getElementById("modal-chain").close();
  renderChains();
});

function startChainExecution(chain) {
  if (!hasProAccess()) return openUpgradeModal(t("proFeatureChains"));
  const allVars = [...new Set((chain.steps || []).flatMap((s) => extractVariables(s)))];
  if (allVars.length > 0) {
    state.activeVariablePrompt = null;
    state.activeVariableChain = chain;
    document.getElementById("modal-vars-title").textContent = chain.title;
    document.getElementById("variables-fields").innerHTML = allVars
      .map((v) => `<label class="field"><span>${escapeHtml(variableLabel(v))}</span><textarea rows="2" data-var="${escapeHtml(v)}"></textarea></label>`)
      .join("");
    document.getElementById("modal-variables").showModal();
  { const firstVar = document.querySelector("#variables-fields input, #variables-fields textarea"); if (firstVar) firstVar.focus(); }
    return;
  }
  openChainRunner(chain.title, [...(chain.steps || [])]);
}

function openChainRunner(title, steps) {
  state.activeChainRunner = { title, steps, index: 0 };
  renderChainRunnerStep();
  document.getElementById("modal-chain-runner").showModal();
}

function renderChainRunnerStep() {
  const r = state.activeChainRunner;
  if (!r || !r.steps.length) return;
  const total = r.steps.length;
  const current = r.index + 1;

  document.getElementById("runner-title").textContent = r.title;
  document.getElementById("runner-progress-text").textContent = t("chainStepProgress", { current, total });
  document.getElementById("runner-bar-fill").style.width = `${Math.round((current / total) * 100)}%`;
  document.getElementById("runner-step-text").value = r.steps[r.index] || "";

  document.getElementById("btn-runner-prev").disabled = r.index <= 0;
  document.getElementById("btn-runner-next").disabled = r.index >= total - 1;
  document.getElementById("btn-runner-insert").textContent =
    r.index >= total - 1 ? t("insertFinalStep") : t("insertAndNext");
}

document.getElementById("runner-step-text").addEventListener("input", (e) => {
  if (state.activeChainRunner) {
    state.activeChainRunner.steps[state.activeChainRunner.index] = e.target.value;
  }
});

document.getElementById("btn-runner-prev").addEventListener("click", () => {
  if (!state.activeChainRunner || state.activeChainRunner.index <= 0) return;
  state.activeChainRunner.index -= 1;
  renderChainRunnerStep();
});

document.getElementById("btn-runner-next").addEventListener("click", () => {
  if (!state.activeChainRunner || state.activeChainRunner.index >= state.activeChainRunner.steps.length - 1) return;
  state.activeChainRunner.index += 1;
  renderChainRunnerStep();
});

document.getElementById("btn-runner-copy").addEventListener("click", () => {
  const txt = document.getElementById("runner-step-text").value;
  dispatchPromptText(txt, "copy");
});

document.getElementById("btn-runner-insert").addEventListener("click", () => {
  const r = state.activeChainRunner;
  if (!r) return;
  const txt = document.getElementById("runner-step-text").value;
  dispatchPromptText(txt, "insert");
  if (r.index < r.steps.length - 1) {
    r.index += 1;
    renderChainRunnerStep();
  } else {
    showStatus(t("chainDone"));
  }
});

loadState();
