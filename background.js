// AI Chat Box v1.9.33 — Background Service Worker (Manifest V3)
// Includes Nested Subfolders, Auto-Folder Keyword Rules, and Prompt Chains.

const TRIAL_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
// "install" = trial starts at install; "first_use" = starts when the first chat is saved.
// Keep in sync with ACO_BILLING_CONFIG.TRIAL_START_MODE in licensing.js.
const TRIAL_START_MODE = "install";

const DEFAULT_STATE = {
  folders: [
    { id: "folder_work", name: "Work & Projects", color: "#4f46e5", parentId: null },
    { id: "folder_coding", name: "Coding & Debug", color: "#059669", parentId: null },
    { id: "folder_research", name: "Research & Learning", color: "#d97706", parentId: null }
  ],
  chats: {},
  prompts: [
    {
      id: "prompt_1",
      title: "Code Review & Refactor",
      category: "Coding",
      content: "Review the following {{language}} code for bugs, edge cases, performance bottlenecks, and readability. Suggest a clean refactored version:\n\n```{{language}}\n{{code}}\n```"
    },
    {
      id: "prompt_2",
      title: "Executive Summary",
      category: "Writing",
      content: "Summarize the following text for a {{audience}} audience. Include 3 key takeaways, potential risks, and recommended next steps:\n\n{{text}}"
    },
    {
      id: "prompt_3",
      title: "Explain Like I'm New",
      category: "Learning",
      content: "Explain {{topic}} in plain, clear language. Use a concrete everyday analogy, then give a concise technical breakdown and one practical example."
    },
    {
      id: "prompt_4",
      title: "Compare Options Table",
      category: "Analysis",
      content: "Compare {{option_a}} vs. {{option_b}} for {{use_case}}. Present a structured comparison table covering pros, cons, cost, and a clear recommendation."
    }
  ],
  rules: [
    {
      id: "rule_default_coding",
      keywords: ["bug", "error", "stacktrace", "refactor", "sql", "docker", "api"],
      platform: "all",
      folderId: "folder_coding",
      enabled: true
    },
    {
      id: "rule_default_research",
      keywords: ["explain", "summarize", "compare", "tutorial", "research"],
      platform: "all",
      folderId: "folder_research",
      enabled: true
    }
  ],
  chains: [
    {
      id: "chain_1",
      title: "Spec → Code → Tests",
      category: "Coding",
      steps: [
        "Design a clean architecture and list edge cases for building {{feature}} in {{language}}. Keep it concise.",
        "Now write the complete, production-ready {{language}} implementation based on the design above.",
        "Now write thorough unit tests covering the happy path and all edge cases we identified, and flag any subtle bugs."
      ]
    },
    {
      id: "chain_2",
      title: "Research → Outline → Final Draft",
      category: "Writing",
      steps: [
        "List the 5 most important insights, common misconceptions, and strong counterarguments about {{topic}} for a {{audience}} audience.",
        "Turn the strongest points above into a tight, structured outline with clear section takeaways.",
        "Now write the polished final draft following that outline—concrete, clear, and free of filler."
      ]
    }
  ],
  settings: {
    dockCollapsed: false,
    language: null
  }
};

// Keep in sync with computeLicenseStatus() in licensing.js (re-check every 7 days, 14-day offline grace).
const POLAR_GRACE_MS = (7 + 14) * 24 * 60 * 60 * 1000;
function hasProAccess(billing = {}) {
  const now = Date.now();
  const withinGrace = !billing.validatedAt || now <= billing.validatedAt + POLAR_GRACE_MS;
  if (billing.isPro && withinGrace && (!billing.expiresAt || billing.expiresAt > now)) return true;
  const start = billing.trialStartAt || now;
  return now < start + TRIAL_DURATION_MS;
}

function matchAutoFolderRule(chat, rules = [], folders = []) {
  if (!Array.isArray(rules) || rules.length === 0) return null;
  const validFolderIds = new Set((folders || []).map((f) => f.id));
  const haystack = `${chat.title || ""}\n${(chat.messages || []).map((m) => m.content || "").join("\n")}`.toLowerCase();

  for (const rule of rules) {
    if (!rule || !rule.enabled || !rule.folderId || !validFolderIds.has(rule.folderId)) continue;
    if (rule.platform && rule.platform !== "all" && rule.platform !== chat.platform) continue;
    const keywords = Array.isArray(rule.keywords) ? rule.keywords : [];
    const matched = keywords.some((kw) => {
      const clean = String(kw || "").trim().toLowerCase();
      return clean.length > 0 && haystack.includes(clean);
    });
    if (matched) return rule.folderId;
  }
  return null;
}

chrome.runtime.onInstalled.addListener(async () => {
  try {
    await chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
  } catch (err) {
    console.warn("sidePanel.setPanelBehavior error:", err);
  }

  const existing = await chrome.storage.local.get(["folders", "chats", "prompts", "rules", "chains", "settings", "billing"]);
  const toSet = {};
  if (!existing.folders) toSet.folders = DEFAULT_STATE.folders;
  if (!existing.chats) {
    toSet.chats = DEFAULT_STATE.chats;
  } else {
    let migrated = false;
    const cleaned = { ...existing.chats };
    for (const key of Object.keys(cleaned)) {
      if ("fullText" in cleaned[key]) {
        delete cleaned[key].fullText;
        migrated = true;
      }
    }
    if (migrated) toSet.chats = cleaned;
  }
  if (!existing.prompts) toSet.prompts = DEFAULT_STATE.prompts;
  if (!existing.rules) toSet.rules = DEFAULT_STATE.rules;
  if (!existing.chains) toSet.chains = DEFAULT_STATE.chains;
  if (!existing.settings) toSet.settings = DEFAULT_STATE.settings;
  if (!existing.billing || !existing.billing.trialStartAt) {
    toSet.billing = {
      isPro: false,
      plan: null,
      licenseKey: null,
      expiresAt: null,
      ...(existing.billing || {}),
      trialStartAt:
        existing.billing && existing.billing.trialStartAt
          ? existing.billing.trialStartAt
          : TRIAL_START_MODE === "install"
          ? Date.now()
          : null
    };
  }
  if (Object.keys(toSet).length > 0) await chrome.storage.local.set(toSet);
});

// Makes sure the chat reader runs in a tab. A reader left behind by an extension update does not
// answer, so a fresh copy is injected. Only runs on sites the manifest already grants access to.
async function ensureContentScript(tabId) {
  try {
    const res = await chrome.tabs.sendMessage(tabId, { type: "PING" });
    if (res && res.ok) return true;
  } catch (_) {
    // no reader in this tab yet: inject below
  }
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ["i18n.js", "licensing.js", "content.js"]
    });
    return true;
  } catch (_) {
    return false;
  }
}

chrome.commands.onCommand.addListener(async (command) => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) return;
  if (command === "open-organizer") {
    chrome.sidePanel.open({ tabId: tab.id }).catch(() => {});
  } else if (command === "index-active-chat") {
    if (await ensureContentScript(tab.id)) {
      chrome.tabs.sendMessage(tab.id, { type: "TRIGGER_SYNC_FROM_COMMAND" }).catch(() => {});
    }
  }
});

const HANDOFF_TARGET_URLS = {
  chatgpt: "https://chatgpt.com/",
  claude: "https://claude.ai/new",
  gemini: "https://gemini.google.com/app",
  grok: "https://grok.com/",
  copilot: "https://copilot.microsoft.com/",
  perplexity: "https://www.perplexity.ai/",
  deepseek: "https://chat.deepseek.com/",
  mistral: "https://chat.mistral.ai/chat",
  poe: "https://poe.com/"
};

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "OPEN_SIDE_PANEL") {
    if (sender.tab && sender.tab.id) chrome.sidePanel.open({ tabId: sender.tab.id }).catch(() => {});
    sendResponse({ ok: true });
    return false;
  }
  if (message.type === "HANDOFF_TO_PLATFORM") {
    const { platform, text } = message.payload || {};
    const targetUrl = HANDOFF_TARGET_URLS[platform];
    if (!targetUrl || typeof text !== "string" || !text.trim()) {
      sendResponse({ ok: false, error: "Invalid handoff target." });
      return false;
    }
    chrome.storage.local
      .set({
        pendingHandoff: {
          platform,
          text,
          expiresAt: Date.now() + 45000
        }
      })
      .then(() => chrome.tabs.create({ url: targetUrl }))
      .then(() => sendResponse({ ok: true }))
      .catch((err) => sendResponse({ ok: false, error: err.message }));
    return true;
  }
  if (message.type === "ENSURE_CONTENT") {
    ensureContentScript(message.tabId).then((ok) => sendResponse({ ok }));
    return true;
  }
  if (message.type === "UPSERT_CHAT") {
    upsertChat(message.payload)
      .then((res) => sendResponse(res))
      .catch((err) => {
        const quota = /quota/i.test(`${err && err.name ? err.name : ""} ${err && err.message ? err.message : ""}`);
        sendResponse({ ok: false, code: quota ? "STORAGE_FULL" : "UNKNOWN", error: err && err.message ? err.message : String(err) });
      });
    return true;
  }
  return false;
});

// Serialize all writes so concurrent saves never overwrite each other.
let upsertQueue = Promise.resolve();
function upsertChat(chatData) {
  const run = upsertQueue.then(() => doUpsertChat(chatData));
  upsertQueue = run.catch(() => {});
  return run;
}

async function doUpsertChat(chatData) {
  if (!chatData || typeof chatData.id !== "string") return { ok: false, code: "INVALID", error: "Invalid chat payload." };
  const { chats = {}, billing = {}, rules = [], folders = [] } = await chrome.storage.local.get([
    "chats",
    "billing",
    "rules",
    "folders"
  ]);
  if (TRIAL_START_MODE === "first_use" && !billing.trialStartAt) {
    billing.trialStartAt = Date.now();
    await chrome.storage.local.set({ billing });
  }
  const proActive = hasProAccess(billing);
  const existing = chats[chatData.id] || {};
  const nextMessages =
    chatData.messages && chatData.messages.length > 0 ? chatData.messages : existing.messages || [];
  const nextAssets =
    Array.isArray(chatData.assets) && chatData.assets.length > 0 ? chatData.assets : existing.assets || [];

  const title = chatData.title || existing.title || "Untitled Chat";
  let folderId = existing.folderId || null;
  if (!folderId && proActive) {
    folderId = matchAutoFolderRule(
      { title, platform: chatData.platform, messages: nextMessages },
      rules,
      folders
    );
  }

  const prevBookmarks = Array.isArray(existing.bookmarks) ? existing.bookmarks : [];
  const nextBookmarks = Array.isArray(chatData.bookmarks)
    ? chatData.bookmarks.filter((i) => Number.isInteger(i) && i >= 0 && i < nextMessages.length)
    : prevBookmarks.filter((i) => Number.isInteger(i) && i >= 0 && i < nextMessages.length);

  const merged = {
    id: chatData.id,
    platform: chatData.platform,
    url: chatData.url,
    title,
    folderId,
    pinned: Boolean(existing.pinned),
    bookmarks: Array.from(new Set(nextBookmarks)).sort((a, b) => a - b),
    messages: nextMessages,
    assets: nextAssets,
    createdAt: existing.createdAt || Date.now(),
    updatedAt: Date.now()
  };
  chats[chatData.id] = merged;
  await chrome.storage.local.set({ chats });
  return { ok: true, chat: merged };
}
