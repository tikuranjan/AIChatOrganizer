// AI Chat Box — notes export for Obsidian (and Markdown tools that support YAML frontmatter).
// Each chat becomes one note with a frontmatter block, its messages, and [[links]] to other notes in the
// same folder. An Index note lists everything. Pure functions: no DOM, so they are easy to test.
(function () {
  const RESERVED = /[\\/:*?"<>|#^[\]]/g;

  // A note name Obsidian can link to: no path or link characters, no leading dots, bounded length.
  function safeName(title) {
    const base = String(title || "Untitled Chat").replace(RESERVED, "-").replace(/\s+/g, " ").trim().replace(/^\.+/, "");
    return (base || "Untitled Chat").slice(0, 80).trim() || "Untitled Chat";
  }

  // Names are unique within the export: "Plan", "Plan 2", "Plan 3", ...
  function uniqueNames(titles) {
    const used = new Map();
    return titles.map((title) => {
      const base = safeName(title);
      const n = (used.get(base.toLowerCase()) || 0) + 1;
      used.set(base.toLowerCase(), n);
      return n === 1 ? base : `${base} ${n}`;
    });
  }

  // YAML double-quoted string: escapes backslashes and quotes, and keeps the value on one line.
  function yamlString(s) {
    return JSON.stringify(String(s || "").replace(/\r?\n/g, " "));
  }

  function isoDate(ms) {
    return ms ? new Date(ms).toISOString() : "";
  }

  // chats: saved chat objects. opts.folderPathById: {folderId: "Work/Sub"}. opts.redactFn(text) -> {text, count}.
  function buildNotes(chats, opts = {}) {
    const folderPath = opts.folderPathById || {};
    const redact = opts.redact === true && typeof opts.redactFn === "function";
    let redacted = 0;
    const clean = (s) => {
      if (!redact) return String(s || "");
      const r = opts.redactFn(String(s || ""));
      redacted += r.count || 0;
      return r.text;
    };
    const ordered = [...chats].sort((a, b) => (a.updatedAt || 0) - (b.updatedAt || 0));
    const cleanedTitles = ordered.map((c) => clean(c.title || "Untitled Chat"));
    const names = uniqueNames(cleanedTitles);
    const byFolder = new Map();
    ordered.forEach((c, i) => {
      const key = c.folderId || "";
      if (!byFolder.has(key)) byFolder.set(key, []);
      byFolder.get(key).push(names[i]);
    });

    const notes = ordered.map((c, i) => {
      const name = names[i];
      const folder = c.folderId ? folderPath[c.folderId] || "" : "";
      const tags = ["ai-chat", (c.platform || "unknown").toLowerCase()];
      const frontmatter = [
        "---",
        `title: ${yamlString(cleanedTitles[i])}`,
        `platform: ${yamlString(c.platform || "")}`,
        `created: ${yamlString(isoDate(c.createdAt))}`,
        `updated: ${yamlString(isoDate(c.updatedAt))}`,
        `folder: ${yamlString(folder)}`,
        `source: ${yamlString(c.url || "")}`,
        `tags: [${tags.map((t) => JSON.stringify(t)).join(", ")}]`,
        "---"
      ].join("\n");
      const body = (c.messages || []).map((m) => `**${m.role === "User" ? "You" : "Assistant"}:** ${clean(m.content)}`).join("\n\n");
      const siblings = (byFolder.get(c.folderId || "") || []).filter((n) => n !== name).slice(0, 10);
      const related = siblings.length ? `\n\n## Related\n${siblings.map((n) => `- [[${n}]]`).join("\n")}` : "";
      return { path: `notes/${name}.md`, name, text: `${frontmatter}\n\n# ${name}\n\n${body}${related}\n` };
    });

    // Index note: every note, grouped by folder
    const groups = new Map();
    notes.forEach((n, i) => {
      const folder = ordered[i].folderId ? folderPath[ordered[i].folderId] || "Unfiled" : "Unfiled";
      if (!groups.has(folder)) groups.set(folder, []);
      groups.get(folder).push(n.name);
    });
    const indexBody = [...groups.keys()].sort().map((f) => `## ${f}\n${groups.get(f).map((n) => `- [[${n}]]`).join("\n")}`).join("\n\n");
    const index = { path: "Index.md", name: "Index", text: `# AI Chat Box export\n\n${notes.length} conversations.\n\n${indexBody}\n` };

    return { files: [index, ...notes.map((n) => ({ path: n.path, text: n.text }))], redacted };
  }

  const api = { buildNotes, safeName, uniqueNames, yamlString };
  if (typeof window !== "undefined") window.AcoObsidian = api;
  if (typeof module !== "undefined") module.exports = api;
})();
