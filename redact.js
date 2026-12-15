// AI Chat Box — sensitive-data detection and redaction (runs entirely on the device).
// Each detector is deliberately strict to keep false positives low. Findings are counted so the
// user sees what will be removed before anything is exported.
(function () {
  const PATTERNS = [
    { type: "PRIVATE-KEY", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g },
    { type: "API-KEY", re: /\b(?:sk-ant-[A-Za-z0-9_-]{20,}|sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{40,}|AIza[0-9A-Za-z_-]{35}|xox[baprs]-[A-Za-z0-9-]{10,})\b/g },
    { type: "TOKEN", re: /\bBearer\s+[A-Za-z0-9._~+/-]{20,}=*/g },
    { type: "EMAIL", re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}\b/g },
    { type: "CARD", re: /(?<![\d-])(?:\d[ -]?){12,18}\d(?![\d-])/g, check: (m) => luhnOk(m.replace(/\D/g, "")) },
    { type: "PHONE", re: /(?<![\w+])\+?\d[\d ().-]{7,18}\d(?![\w])/g, check: (m, text, i) => phoneOk(m) && !contextRulesOut(text, i, "PHONE") },
    { type: "IP", re: /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g, check: (m, text, i) => m !== "0.0.0.0" && m !== "127.0.0.1" && !contextRulesOut(text, i, "IP") }
  ];

  function luhnOk(digits) {
    if (digits.length < 13 || digits.length > 19) return false;
    let sum = 0, alt = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let n = Number(digits[i]);
      if (alt) { n *= 2; if (n > 9) n -= 9; }
      sum += n; alt = !alt;
    }
    return sum % 10 === 0;
  }

  // A phone number needs 10 to 15 digits, and a plus sign or separators. Plain digit runs (years,
  // ids, counts) are left alone.
  function phoneOk(m) {
    const digits = m.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) return false;
    if (/^\d{4}[-/.]\d{1,2}[-/.]\d{1,2}$/.test(m.trim())) return false; // dates such as 2026-12-13
    if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(m.trim())) return false; // dotted-quad IPv4 addresses (handled by IP detector)
    return /[+()\s.-]/.test(m);
  }

  // Words just before a match that mean it is not personal data: an ISBN or ISSN number, a document
  // identifier, or a version number (for example "Version 2.10.3.4").
  function contextRulesOut(text, index, type) {
    const before = String(text || "").slice(Math.max(0, index - 14), index).toLowerCase();
    if (type === "PHONE" && /\b(?:isbn|issn|doi|ref|order|invoice|tracking)[\s#:-]*$/.test(before)) return true;
    if (type === "IP" && /\b(?:version|ver|v|build|release)[\s.:#-]*$/.test(before)) return true;
    return false;
  }

  // Returns every finding without changing the text: [{type, value, index}]
  function findSensitive(text) {
    const out = [];
    if (!text) return out;
    for (const p of PATTERNS) {
      p.re.lastIndex = 0;
      let m;
      while ((m = p.re.exec(text)) !== null) {
        if (!p.check || p.check(m[0], text, m.index)) out.push({ type: p.type, value: m[0], index: m.index });
        if (m[0].length === 0) p.re.lastIndex++;
      }
    }
    return out;
  }

  // Replaces each finding with a labelled placeholder. Detectors run in the order above, so a longer
  // secret (such as a private key) is removed before any shorter pattern could match inside it.
  function redactText(text) {
    let out = String(text || "");
    let count = 0;
    for (const p of PATTERNS) {
      out = out.replace(p.re, (m, ...rest) => {
        const idx = rest[rest.length - 2];
        if (p.check && !p.check(m, out, idx)) return m;
        count++;
        return `[REDACTED-${p.type}]`;
      });
    }
    return { text: out, count };
  }

  // Redacts a saved chat for export. Returns a new object; the stored chat is never modified.
  function redactChat(chat) {
    let total = 0;
    const messages = (chat.messages || []).map((m) => {
      const r = redactText(m.content);
      total += r.count;
      return { ...m, content: r.text };
    });
    const title = redactText(chat.title);
    total += title.count;
    return { ...chat, title: title.text, messages, _redacted: total };
  }

  const api = { findSensitive, redactText, redactChat, luhnOk };
  if (typeof window !== "undefined") window.AcoRedact = api;
  if (typeof module !== "undefined") module.exports = api;
})();
