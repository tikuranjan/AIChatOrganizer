// AI Chat Organizer v1.3 — Background Service Worker (Manifest V3)

const TRIAL_DURATION_MS = 2 * 24 * 60 * 60 * 1000; // 2 days

const DEFAULT_STATE = {
  folders: [
    { id: "folder_work", name: "Work & Projects", color: "#4f46e5" },
    { id: "folder_coding", name: "Coding & Debug", color: "#059669" },
    { id: "folder_research", name: "Research & Learning", color: "#d97706" }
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
  settings: {
    dockCollapsed: false,
    language: null
  }
};

function isAccessAllowed(billing = {}) {
  const now = Date.now();
  if (billing.isPro && (!billing.expiresAt || billing.expiresAt > now)) return true;
  const start = billing.trialStartAt || now;
  return now < start + TRIAL_DURATION_MS;
}

chrome.runtime.onInstalled.addListener(async () => {
  try {
    await chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
  } catch (err) {
    console.warn("sidePanel.setPanelBehavior error:", err);
  }

  const existing = await chrome.storage.local.get(["folders", "chats", "prompts", "settings", "billing"]);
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
  if (!existing.settings) toSet.settings = DEFAULT_STATE.settings;
  if (!existing.billing || !existing.billing.trialStartAt) {
    toSet.billing = {
      trialStartAt: Date.now(),
      isPro: false,
      plan: null,
      licenseKey: null,
      expiresAt: null
    };
  }
  if (Object.keys(toSet).length > 0) await chrome.storage.local.set(toSet);
});

chrome.commands.onCommand.addListener(async (command) => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) return;
  if (command === "open-organizer") {
    chrome.sidePanel.open({ tabId: tab.id }).catch(() => {});
  } else if (command === "index-active-chat") {
    chrome.tabs.sendMessage(tab.id, { type: "TRIGGER_SYNC_FROM_COMMAND" }).catch(() => {});
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "OPEN_SIDE_PANEL") {
    if (sender.tab && sender.tab.id) chrome.sidePanel.open({ tabId: sender.tab.id }).catch(() => {});
    sendResponse({ ok: true });
    return false;
  }
  if (message.type === "UPSERT_CHAT") {
    upsertChat(message.payload)
      .then((res) => sendResponse(res))
      .catch((err) => sendResponse({ ok: false, error: err.message }));
    return true;
  }
  return false;
});

// Serialize all writes: concurrent saves (two tabs, auto-sync + manual) used to overwrite each other.
let upsertQueue = Promise.resolve();
function upsertChat(chatData) {
  const run = upsertQueue.then(() => doUpsertChat(chatData));
  upsertQueue = run.catch(() => {});
  return run;
}

async function doUpsertChat(chatData) {
  if (!chatData || typeof chatData.id !== "string") return { ok: false, error: "Invalid chat payload." };
  const { chats = {}, billing = {} } = await chrome.storage.local.get(["chats", "billing"]);
  if (!isAccessAllowed(billing)) {
    return { ok: false, code: "TRIAL_EXPIRED", error: "2-day trial expired. Subscription required." };
  }
  const existing = chats[chatData.id] || {};
  const nextMessages =
    chatData.messages && chatData.messages.length > 0 ? chatData.messages : existing.messages || [];
  const nextAssets =
    Array.isArray(chatData.assets) && chatData.assets.length > 0 ? chatData.assets : existing.assets || [];

  const merged = {
    id: chatData.id,
    platform: chatData.platform,
    url: chatData.url,
    title: chatData.title || existing.title || "Untitled Chat",
    folderId: existing.folderId || null,
    pinned: Boolean(existing.pinned),
    messages: nextMessages,
    assets: nextAssets,
    createdAt: existing.createdAt || Date.now(),
    updatedAt: Date.now()
  };
  chats[chatData.id] = merged;
  await chrome.storage.local.set({ chats });
  return { ok: true, chat: merged };
}
