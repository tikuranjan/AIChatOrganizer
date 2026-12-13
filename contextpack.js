// AI Chat Box — context pack: turn selected chats into one Markdown document that fits a size limit.
// Token counts are estimates (about 4 characters per token). Oldest messages are dropped first, and the
// number dropped is reported so the user knows what was left out.
(function () {
  const CHARS_PER_TOKEN = 4;

  function estimateTokens(s) {
    return Math.ceil(String(s || "").length / CHARS_PER_TOKEN);
  }

  function renderPack(entries, omitted) {
    const parts = ["# Context pack", "", "These earlier conversations are shared as context. Continue from them.", ""];
    if (omitted > 0) parts.push(`_Earlier messages left out to fit the size limit: ${omitted}._`, "");
    for (const e of entries) {
      parts.push(`## ${e.title}`, `_${e.platform} · ${e.date}_`, "");
      for (const m of e.messages) parts.push(`**${m.role}:** ${m.content}`, "");
    }
    return parts.join("\n");
  }

  // chats: saved chat objects. opts.redactFn(text) -> {text, count} is applied when opts.redact is true.
  function buildContextPack(chats, budgetTokens, opts = {}) {
    const redact = opts.redact === true && typeof opts.redactFn === "function";
    let redacted = 0;
    const clean = (s) => {
      if (!redact) return String(s || "");
      const r = opts.redactFn(String(s || ""));
      redacted += r.count || 0;
      return r.text;
    };
    // Oldest first, so the pack reads as a timeline.
    const ordered = [...chats].sort((a, b) => (a.updatedAt || 0) - (b.updatedAt || 0));
    const entries = ordered.map((c) => ({
      title: clean(c.title || "Untitled Chat"),
      platform: c.platform || "",
      date: c.updatedAt ? new Date(c.updatedAt).toISOString().slice(0, 10) : "",
      messages: (c.messages || []).map((m) => ({ role: m.role === "User" ? "User" : "Assistant", content: clean(m.content) }))
    }));

    let omitted = 0;
    const total = () => estimateTokens(renderPack(entries, omitted));
    // Drop the oldest message from whichever chat currently holds the most, until the pack fits.
    while (total() > budgetTokens) {
      let target = null;
      for (const e of entries) if (e.messages.length && (!target || e.messages.length > target.messages.length)) target = e;
      if (!target) break;
      target.messages.shift();
      omitted++;
    }
    const text = renderPack(entries, omitted);
    return { text, tokens: estimateTokens(text), omitted, redacted, budgetTokens };
  }

  const api = { estimateTokens, buildContextPack };
  if (typeof window !== "undefined") window.AcoContextPack = api;
  if (typeof module !== "undefined") module.exports = api;
})();
