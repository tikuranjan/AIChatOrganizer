// AI Chat Box v1.9.41 — Content Script (Media/ZIP Attachment Extractor + Authenticated Asset Fetcher)

(function () {
  // A reader left behind by an extension reload is dead: it stops its heartbeat once it notices
  // the extension is gone. Only a reader with a fresh heartbeat counts as running. This lets a
  // freshly injected reader take over instead of silently exiting.
  if (window.__ACO_LOADED__ && Date.now() - (window.__ACO_HEARTBEAT__ || 0) < 4000) return;
  window.__ACO_LOADED__ = true;
  window.__ACO_HEARTBEAT__ = Date.now();

  let cachedPrompts = [];
  let cachedChains = [];
  let dockCollapsed = false;
  let currentLang = detectDefaultLocale();
  let currentBilling = {};
  let lastSavedHash = "";
  let observerTimer = null;
  let urlPollInterval = null;
  let observer = null;
  let observedTarget = null;

  function isContextValid() {
    try {
      return Boolean(typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.id);
    } catch (_) {
      return false;
    }
  }

  function teardownIfInvalid() {
    if (isContextValid()) return false;
    clearTimeout(observerTimer);
    if (urlPollInterval) {
      clearInterval(urlPollInterval);
      urlPollInterval = null;
    }
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    return true;
  }

  function t(key, vars) {
    return acoT(currentLang, key, vars);
  }

  function hasAccess() {
    return true; // Core chat saving & slash prompts (up to 5 on Free) are always available
  }

  function hasProAccess() {
    return computeLicenseStatus(currentBilling).hasProAccess;
  }

  function detectPlatform() {
    const host = window.location.hostname;
    const path = window.location.pathname || "";
    if (host.includes("chatgpt.com") || host.includes("chat.openai.com")) return "chatgpt";
    if (host.includes("claude.ai")) return "claude";
    if (host.includes("gemini.google.com")) return "gemini";
    if (host.includes("grok.com") || (host.includes("x.com") && path.startsWith("/i/grok"))) return "grok";
    if (host.includes("copilot.microsoft.com") || host.includes("m365.cloud.microsoft")) return "copilot";
    if (host.includes("perplexity.ai")) return "perplexity";
    if (host.includes("deepseek.com")) return "deepseek";
    if (host.includes("chat.mistral.ai")) return "mistral";
    if (host.includes("poe.com")) return "poe";
    return "unknown";
  }

  function getChatIdForUrl(platform, rawUrl = window.location.href) {
    let parsed;
    try {
      parsed = new URL(rawUrl, window.location.origin);
    } catch (_) {
      return `${platform}:home`;
    }
    const path = parsed.pathname.replace(/\/+$/, "");
    const parts = path.split("/").filter(Boolean);
    const params = parsed.searchParams;
    if (platform === "chatgpt") {
      const idx = parts.indexOf("c");
      if (idx !== -1 && parts[idx + 1]) return `chatgpt:${parts[idx + 1]}`;
    } else if (platform === "claude") {
      const idx = parts.indexOf("chat");
      if (idx !== -1 && parts[idx + 1]) return `claude:${parts[idx + 1]}`;
    } else if (platform === "gemini") {
      const idx = parts.indexOf("app");
      if (idx !== -1 && parts[idx + 1]) return `gemini:${parts[idx + 1]}`;
    } else if (platform === "grok") {
      const convParam = params.get("conversation");
      if (convParam) return `grok:${convParam}`;
      const cIdx = parts.indexOf("c");
      if (cIdx !== -1 && parts[cIdx + 1]) return `grok:${parts[cIdx + 1]}`;
      const chatIdx = parts.indexOf("chat");
      if (chatIdx !== -1 && parts[chatIdx + 1]) return `grok:${parts[chatIdx + 1]}`;
    } else if (platform === "copilot") {
      const chatsIdx = parts.indexOf("chats");
      if (chatsIdx !== -1 && parts[chatsIdx + 1]) return `copilot:${parts[chatsIdx + 1]}`;
      const convParam = params.get("conversationId") || params.get("chatId");
      if (convParam) return `copilot:${convParam}`;
    } else if (platform === "perplexity") {
      const sIdx = parts.indexOf("search");
      if (sIdx !== -1 && parts[sIdx + 1]) return `perplexity:${parts[sIdx + 1]}`;
      const tIdx = parts.indexOf("thread");
      if (tIdx !== -1 && parts[tIdx + 1]) return `perplexity:${parts[tIdx + 1]}`;
    } else if (platform === "deepseek") {
      const sIdx = parts.indexOf("s");
      if (sIdx !== -1 && parts[sIdx + 1]) return `deepseek:${parts[sIdx + 1]}`;
      const cIdx = parts.indexOf("chat");
      if (cIdx !== -1 && parts[cIdx + 1]) return `deepseek:${parts[cIdx + 1]}`;
    } else if (platform === "mistral") {
      const cIdx = parts.indexOf("chat");
      if (cIdx !== -1 && parts[cIdx + 1]) return `mistral:${parts[cIdx + 1]}`;
    } else if (platform === "poe") {
      const cIdx = parts.indexOf("chat");
      if (cIdx !== -1 && parts[cIdx + 1]) return `poe:${parts[cIdx + 1]}`;
    }
    // No leading slash, so new-chat pages become "claude:new", "gemini:app", etc. and match the
    // transient-ID pattern that migrates the record once the real chat URL appears.
    const bare = path.replace(/^\/+/, "");
    return `${platform}:${bare || "home"}`;
  }

  function getChatId(platform) {
    return getChatIdForUrl(platform, window.location.href);
  }

  // ---------- Media, SVG & File/ZIP Attachment Extractor ----------
  const DOWNLOADABLE_EXT_RE = /\.(zip|tar|gz|7z|rar|pdf|csv|xlsx|xls|docx|doc|pptx|ppt|png|jpe?g|webp|gif|svg|mp3|wav|ogg|m4a|mp4|webm|mov|json|xml|txt|md|py|js|html|css|sql)(\?|$)/i;

  function guessFilenameFromUrl(url, fallbackBase, defaultExt) {
    try {
      if (url.startsWith("data:")) {
        const mimeMatch = url.match(/^data:([^;]+)/);
        const mime = mimeMatch ? mimeMatch[1] : "";
        const ext = mimeToExt(mime) || defaultExt;
        return `${fallbackBase}.${ext}`;
      }
      const u = new URL(url, window.location.href);
      const seg = decodeURIComponent(u.pathname.split("/").filter(Boolean).pop() || "");
      const clean = seg.replace(/[^a-zA-Z0-9._-]/g, "_");
      if (clean && clean.includes(".") && clean.length <= 80) return clean;
    } catch (_) {}
    return `${fallbackBase}.${defaultExt}`;
  }

  function mimeToExt(mime = "") {
    const m = mime.toLowerCase().split(";")[0].trim();
    const map = {
      "image/png": "png",
      "image/jpeg": "jpg",
      "image/webp": "webp",
      "image/gif": "gif",
      "image/svg+xml": "svg",
      "audio/mpeg": "mp3",
      "audio/wav": "wav",
      "audio/ogg": "ogg",
      "video/mp4": "mp4",
      "video/webm": "webm",
      "application/zip": "zip",
      "application/x-zip-compressed": "zip",
      "application/pdf": "pdf",
      "text/csv": "csv",
      "application/json": "json",
      "text/plain": "txt",
      "text/markdown": "md",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx"
    };
    return map[m] || "";
  }

  function extractAssetsFromNode(el, messageIndex, seenUrls, assetCounter) {
    const found = [];

    // 1. Images (generated art, charts, uploads — skip tiny UI avatars/icons)
    el.querySelectorAll("img").forEach((img) => {
      const src = img.currentSrc || img.src || "";
      if (!src) return;
      const w = img.naturalWidth || img.width || 0;
      const h = img.naturalHeight || img.height || 0;
      if ((w > 0 && w < 48) || (h > 0 && h < 48)) return;
      if (seenUrls.has(src)) return;
      seenUrls.add(src);
      assetCounter.n += 1;
      const filename = guessFilenameFromUrl(src, `image_${String(assetCounter.n).padStart(2, "0")}`, "png");
      found.push({
        kind: "media",
        mediaType: "image",
        url: src,
        filename,
        alt: (img.alt || "").slice(0, 120),
        messageIndex
      });
    });

    // 2. Audio & Video elements
    el.querySelectorAll("audio, video").forEach((mediaEl) => {
      const isVideo = mediaEl.tagName.toLowerCase() === "video";
      const src = mediaEl.currentSrc || mediaEl.src || (mediaEl.querySelector("source") && mediaEl.querySelector("source").src) || "";
      if (!src || seenUrls.has(src)) return;
      seenUrls.add(src);
      assetCounter.n += 1;
      const filename = guessFilenameFromUrl(
        src,
        `${isVideo ? "video" : "audio"}_${String(assetCounter.n).padStart(2, "0")}`,
        isVideo ? "mp4" : "mp3"
      );
      found.push({
        kind: "media",
        mediaType: isVideo ? "video" : "audio",
        url: src,
        filename,
        messageIndex
      });
    });

    // 3. Large inline SVGs (charts, diagrams, Mermaid renders — skip UI icons)
    el.querySelectorAll("svg").forEach((svg) => {
      const rect = svg.getBoundingClientRect();
      if (rect.width < 80 || rect.height < 80) return;
      const markup = new XMLSerializer().serializeToString(svg);
      if (!markup || markup.length < 200) return;
      const dataUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(markup);
      if (seenUrls.has(dataUrl)) return;
      seenUrls.add(dataUrl);
      assetCounter.n += 1;
      found.push({
        kind: "media",
        mediaType: "svg",
        url: dataUrl,
        filename: `diagram_${String(assetCounter.n).padStart(2, "0")}.svg`,
        messageIndex
      });
    });

    // 4. Downloadable files & ZIPs returned by AI (sandbox:/, blob:, download attr, or file extensions)
    el.querySelectorAll("a[href]").forEach((a) => {
      const href = a.href || a.getAttribute("href") || "";
      if (!href || href.startsWith("javascript:") || href.startsWith("#")) return;
      const hasDownloadAttr = a.hasAttribute("download");
      const isBlob = href.startsWith("blob:");
      const isFileLink =
        hasDownloadAttr ||
        isBlob ||
        DOWNLOADABLE_EXT_RE.test(href) ||
        /\/files\/|download|googleusercontent\.com\/(generated|file)/i.test(href);
      if (!isFileLink || seenUrls.has(href)) return;
      seenUrls.add(href);
      assetCounter.n += 1;

      const dlName = (a.getAttribute("download") || "").trim();
      const textName = (a.textContent || "").trim();
      let filename = dlName;
      if (!filename && DOWNLOADABLE_EXT_RE.test(textName) && textName.length <= 80) {
        filename = textName.replace(/[^a-zA-Z0-9._-]/g, "_");
      }
      if (!filename) {
        filename = guessFilenameFromUrl(href, `attachment_${String(assetCounter.n).padStart(2, "0")}`, "bin");
      }
      const isZip = /\.zip(\?|$)/i.test(filename) || /\.zip(\?|$)/i.test(href);
      found.push({
        kind: "attachment",
        mediaType: isZip ? "zip" : "file",
        url: href,
        filename,
        label: textName.slice(0, 100),
        messageIndex
      });
    });

    return found;
  }

  // ---------- High-Fidelity DOM -> Markdown Serializer ----------
  function serializeTable(tableEl) {
    const rows = Array.from(tableEl.querySelectorAll("tr"));
    if (rows.length === 0) return "";
    const grid = rows.map((tr) =>
      Array.from(tr.querySelectorAll("th, td")).map((cell) =>
        domToMarkdown(cell).replace(/\n+/g, " ").replace(/\|/g, "\\|").trim()
      )
    );
    const colCount = Math.max(...grid.map((r) => r.length), 1);
    const padRow = (r) => {
      const copy = [...r];
      while (copy.length < colCount) copy.push("");
      return "| " + copy.join(" | ") + " |";
    };
    const header = padRow(grid[0]);
    const sep = "| " + Array(colCount).fill("---").join(" | ") + " |";
    const body = grid.slice(1).map(padRow);
    return `\n\n${[header, sep, ...body].join("\n")}\n\n`;
  }

  function domToMarkdown(node, listDepth = 0) {
    if (!node) return "";
    if (node.nodeType === Node.TEXT_NODE) {
      // Escape "<" that could start an HTML tag, so chat text cannot become live markup in the .md file.
      return node.nodeValue.replace(/\s+/g, " ").replace(/(?<!\\)<(?=[A-Za-z\/!?])/g, "\\<");
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return "";

    const tag = node.tagName.toLowerCase();
    if (["button", "svg", "style", "script", "noscript", "nav"].includes(tag)) return "";
    if (node.getAttribute && node.getAttribute("aria-hidden") === "true" && tag !== "code") return "";

    if (tag === "br") return "\n";
    if (tag === "hr") return "\n\n---\n\n";

    if (tag === "img") {
      const src = node.currentSrc || node.src || "";
      const alt = (node.alt || "image").trim();
      return src ? `\n\n![${alt}](${src})\n\n` : "";
    }

    if (tag === "pre") {
      const codeEl = node.querySelector("code");
      let lang = "";
      if (codeEl && codeEl.className) {
        const m = String(codeEl.className).match(/language-([a-zA-Z0-9_+-]+)/);
        if (m) lang = m[1];
      }
      const raw = (codeEl ? codeEl.textContent : node.textContent || "").replace(/\n+$/, "");
      return `\n\n\`\`\`${lang}\n${raw}\n\`\`\`\n\n`;
    }

    if (tag === "code") {
      const txt = (node.textContent || "").trim();
      if (!txt) return "";
      // Inline code containing a backtick needs a double-backtick fence (Markdown spec).
      if (txt.includes("`")) return `\`\` ${txt} \`\``;
      return `\`${txt}\``;
    }

    if (tag === "table") return serializeTable(node);

    const childrenMd = () =>
      Array.from(node.childNodes)
        .map((c) => domToMarkdown(c, listDepth))
        .join("");

    if (/^h[1-6]$/.test(tag)) {
      const level = Number(tag[1]);
      const inner = childrenMd().trim();
      return inner ? `\n\n${"#".repeat(level)} ${inner}\n\n` : "";
    }
    if (tag === "strong" || tag === "b") {
      const inner = childrenMd().trim();
      return inner ? `**${inner}**` : "";
    }
    if (tag === "em" || tag === "i") {
      const inner = childrenMd().trim();
      return inner ? `*${inner}*` : "";
    }
    if (tag === "a") {
      const inner = childrenMd().trim();
      const href = node.getAttribute("href");
      if (!inner) return "";
      if (href && /^(https?:\/\/|blob:)/i.test(href)) return `[${inner}](${href})`;
      return inner;
    }
    if (tag === "blockquote") {
      const inner = childrenMd().trim();
      if (!inner) return "";
      return "\n\n" + inner.split("\n").map((l) => `> ${l}`).join("\n") + "\n\n";
    }
    if (tag === "ul" || tag === "ol") {
      const isOrdered = tag === "ol";
      const indent = "  ".repeat(listDepth);
      let idx = 1;
      const items = Array.from(node.children)
        .filter((el) => el.tagName && el.tagName.toLowerCase() === "li")
        .map((li) => {
          const prefix = isOrdered ? `${idx++}. ` : "- ";
          const text = Array.from(li.childNodes)
            .map((c) => domToMarkdown(c, listDepth + 1))
            .join("")
            .trim()
            .replace(/\n{2,}/g, "\n" + indent + "  ");
          return `${indent}${prefix}${text}`;
        });
      return items.length ? `\n\n${items.join("\n")}\n\n` : "";
    }
    if (tag === "p" || tag === "div" || tag === "section" || tag === "article") {
      const inner = childrenMd();
      return tag === "p" ? `\n\n${inner.trim()}\n\n` : inner;
    }
    return childrenMd();
  }

  function cleanToMarkdown(el) {
    if (!el) return "";
    const clone = el.cloneNode(true);
    clone.querySelectorAll("button, svg, style, script").forEach((n) => n.remove());
    const md = domToMarkdown(clone)
      .replace(/^#{1,6}\s*(You said|Gemini said)\s*/i, "")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    // textContent, not innerText: innerText is empty for hidden or not-yet-rendered nodes.
    return md || (clone.textContent || "").replace(/\s+/g, " ").trim();
  }

  function filterTopLevelMatches(nodeList) {
    const arr = Array.from(nodeList);
    return arr.filter((el) => !arr.some((other) => other !== el && other.contains(el)));
  }

  function fallbackTurnsFromUserElements(userEls, isUserFn) {
    if (!Array.isArray(userEls) || userEls.length === 0) return [];
    let threadContainer = userEls[0].parentElement;
    while (
      threadContainer &&
      threadContainer !== document.body &&
      userEls.some((u) => !threadContainer.contains(u))
    ) {
      threadContainer = threadContainer.parentElement;
    }
    if (!threadContainer || threadContainer === document.body) return [];
    const blocks = Array.from(threadContainer.children).filter(
      (child) =>
        child.nodeType === 1 &&
        !String(child.id || "").startsWith("aco-") &&
        (child.textContent || "").trim().length > 0
    );
    if (blocks.length < userEls.length) return [];
    return blocks.map((el) => ({ role: isUserFn(el) ? "User" : "Assistant", el }));
  }

  function getTurnNodesAndRoles(platform) {
    const turns = [];
    if (platform === "chatgpt") {
      filterTopLevelMatches(document.querySelectorAll("[data-message-author-role]")).forEach((el) => {
        const role = el.getAttribute("data-message-author-role") === "user" ? "User" : "Assistant";
        turns.push({ role, el });
      });
    } else if (platform === "claude") {
      const CLAUDE_SELECTOR = [
        '[data-testid="user-message"]',
        '[data-testid="chat-message-content"]',
        '[data-testid*="assistant-message"]',
        '.font-user-message',
        '.font-claude-message',
        '.font-claude-response',
        '[class*="font-claude-response"]',
        '.standard-markdown',
        '.progressive-markdown',
        '[data-is-streaming]'
      ].join(", ");

      const isClaudeUser = (el) =>
        el.matches('[data-testid="user-message"], .font-user-message') ||
        Boolean(el.querySelector('[data-testid="user-message"], .font-user-message')) ||
        Boolean(el.closest('[data-testid="user-message"], .font-user-message'));

      const raw = filterTopLevelMatches(document.querySelectorAll(CLAUDE_SELECTOR));
      if (raw.length > 0 && raw.some((el) => !isClaudeUser(el))) {
        raw.forEach((el) => turns.push({ role: isClaudeUser(el) ? "User" : "Assistant", el }));
      } else {
        const userEls = filterTopLevelMatches(document.querySelectorAll('[data-testid="user-message"], .font-user-message'));
        turns.push(...fallbackTurnsFromUserElements(userEls, isClaudeUser));
      }
    } else if (platform === "gemini") {
      const GEMINI_SELECTOR = [
        "user-query",
        "model-response",
        ".user-query-container",
        ".response-container",
        '[data-test-id="user-query"]',
        '[data-test-id="model-response"]',
        "message-content"
      ].join(", ");
      const isGeminiUser = (el) => {
        const tag = el.tagName.toLowerCase();
        const dt = (el.getAttribute("data-test-id") || "").toLowerCase();
        return (
          tag === "user-query" ||
          el.classList.contains("user-query-container") ||
          dt.includes("user") ||
          Boolean(el.querySelector("user-query, .user-query-container")) ||
          Boolean(el.closest("user-query, .user-query-container"))
        );
      };
      const raw = filterTopLevelMatches(document.querySelectorAll(GEMINI_SELECTOR));
      if (raw.length > 0 && raw.some((el) => !isGeminiUser(el))) {
        raw.forEach((el) => turns.push({ role: isGeminiUser(el) ? "User" : "Assistant", el }));
      } else {
        const userEls = filterTopLevelMatches(document.querySelectorAll("user-query, .user-query-container"));
        turns.push(...fallbackTurnsFromUserElements(userEls, isGeminiUser));
      }
    } else if (platform === "grok") {
      const GROK_SELECTOR = [
        '[data-testid="user-message"]',
        '[data-testid="assistant-message"]',
        '[data-testid="grok-message"]',
        ".message-bubble",
        '[class*="response-content-markdown"]',
        '[class*="message-content"]'
      ].join(", ");
      const raw = filterTopLevelMatches(document.querySelectorAll(GROK_SELECTOR));
      const isGrokUser = (el, idx = 0) => {
        const dt = (el.getAttribute("data-testid") || "").toLowerCase();
        const cls = String(el.className || "").toLowerCase();
        const parentCls = String((el.parentElement && el.parentElement.className) || "").toLowerCase();
        return (
          dt.includes("user") ||
          cls.includes("items-end") ||
          parentCls.includes("items-end") ||
          Boolean(el.querySelector('[data-testid="user-message"]')) ||
          (el.matches(".message-bubble") && !cls.includes("markdown") && idx % 2 === 0)
        );
      };
      if (raw.length > 0 && raw.some((el, idx) => !isGrokUser(el, idx))) {
        raw.forEach((el, idx) => turns.push({ role: isGrokUser(el, idx) ? "User" : "Assistant", el }));
      } else {
        const userEls = filterTopLevelMatches(document.querySelectorAll('[data-testid="user-message"]'));
        turns.push(...fallbackTurnsFromUserElements(userEls, (el) => isGrokUser(el, 0)));
      }
    } else if (platform === "copilot") {
      const COPILOT_SELECTOR = [
        '[data-content="user-message"]',
        '[data-content="ai-message"]',
        '[data-testid="user-message"]',
        '[data-testid="ai-message"]',
        '[data-testid="copilot-message"]',
        '[data-testid="chat-turn"]',
        ".user-message",
        ".ai-message"
      ].join(", ");
      const isCopilotUser = (el) => {
        const dc = (el.getAttribute("data-content") || "").toLowerCase();
        const dt = (el.getAttribute("data-testid") || "").toLowerCase();
        const cls = String(el.className || "").toLowerCase();
        return (
          dc.includes("user") ||
          dt.includes("user") ||
          cls.includes("user-message") ||
          Boolean(el.querySelector('[data-content="user-message"], [data-testid="user-message"], .user-message'))
        );
      };
      const raw = filterTopLevelMatches(document.querySelectorAll(COPILOT_SELECTOR));
      if (raw.length > 0 && raw.some((el) => !isCopilotUser(el))) {
        raw.forEach((el) => turns.push({ role: isCopilotUser(el) ? "User" : "Assistant", el }));
      } else {
        const userEls = filterTopLevelMatches(
          document.querySelectorAll('[data-content="user-message"], [data-testid="user-message"], .user-message')
        );
        turns.push(...fallbackTurnsFromUserElements(userEls, isCopilotUser));
      }
    } else if (platform === "perplexity") {
      // Exclude thread-title h1 headings when [data-testid="user-query"] already captures the user prompt
      const hasUserQueryTestId = document.querySelector('[data-testid="user-query"]') !== null;
      const PERP_SELECTOR = [
        '[data-testid="user-query"]',
        hasUserQueryTestId ? "" : '[data-testid="query-text"]',
        hasUserQueryTestId ? "" : ".query-text",
        '[data-renderer="lm"]',
        '[id^="markdown-content-"]',
        '[class*="prose"]'
      ]
        .filter(Boolean)
        .join(", ");
      const isPerpUser = (el) => {
        const dt = (el.getAttribute("data-testid") || "").toLowerCase();
        const cls = String(el.className || "").toLowerCase();
        return (
          dt.includes("query") ||
          cls.includes("query-text") ||
          Boolean(el.querySelector('[data-testid="user-query"], .query-text')) ||
          Boolean(el.closest('[data-testid="user-query"]'))
        );
      };
      const raw = filterTopLevelMatches(document.querySelectorAll(PERP_SELECTOR));
      if (raw.length > 0 && raw.some((el) => !isPerpUser(el))) {
        raw.forEach((el) => turns.push({ role: isPerpUser(el) ? "User" : "Assistant", el }));
      } else {
        const userEls = filterTopLevelMatches(document.querySelectorAll('[data-testid="user-query"], .query-text'));
        turns.push(...fallbackTurnsFromUserElements(userEls, isPerpUser));
      }
    } else if (platform === "deepseek") {
      const DEEPSEEK_SELECTOR = [
        ".ds-markdown",
        "[data-message-author-role]",
        '[class*="fbb737a4"]',
        '[class*="user-message"]',
        '[class*="assistant-message"]'
      ].join(", ");
      const isDeepseekUser = (el, idx = 0) => {
        const roleAttr = (el.getAttribute("data-message-author-role") || "").toLowerCase();
        const cls = String(el.className || "").toLowerCase();
        return (
          roleAttr === "user" ||
          cls.includes("user") ||
          Boolean(el.querySelector('[data-message-author-role="user"], [class*="fbb737a4"]')) ||
          (!cls.includes("ds-markdown") && !roleAttr && idx % 2 === 0)
        );
      };
      const raw = filterTopLevelMatches(document.querySelectorAll(DEEPSEEK_SELECTOR));
      if (raw.length > 0 && raw.some((el, idx) => !isDeepseekUser(el, idx))) {
        raw.forEach((el, idx) => turns.push({ role: isDeepseekUser(el, idx) ? "User" : "Assistant", el }));
      } else {
        const userEls = filterTopLevelMatches(document.querySelectorAll('[data-message-author-role="user"], [class*="fbb737a4"]'));
        turns.push(...fallbackTurnsFromUserElements(userEls, (el) => isDeepseekUser(el, 0)));
      }
    } else if (platform === "mistral") {
      const MISTRAL_SELECTOR = [
        "[data-message-author-role]",
        '[data-testid="user-message"]',
        '[data-testid="assistant-message"]',
        '[data-testid="text-message-part"]',
        ".prose"
      ].join(", ");
      const isMistralUser = (el) => {
        const roleAttr = (el.getAttribute("data-message-author-role") || "").toLowerCase();
        const dt = (el.getAttribute("data-testid") || "").toLowerCase();
        return (
          roleAttr === "user" ||
          dt.includes("user") ||
          Boolean(el.querySelector('[data-message-author-role="user"], [data-testid="user-message"]')) ||
          Boolean(el.closest('[data-message-author-role="user"], [data-testid="user-message"]'))
        );
      };
      const raw = filterTopLevelMatches(document.querySelectorAll(MISTRAL_SELECTOR));
      if (raw.length > 0 && raw.some((el) => !isMistralUser(el))) {
        raw.forEach((el) => turns.push({ role: isMistralUser(el) ? "User" : "Assistant", el }));
      } else {
        const userEls = filterTopLevelMatches(document.querySelectorAll('[data-message-author-role="user"], [data-testid="user-message"]'));
        turns.push(...fallbackTurnsFromUserElements(userEls, isMistralUser));
      }
    } else if (platform === "poe") {
      const POE_SELECTOR = [
        '[class*="Message_rightSideMessageBubble"]',
        '[class*="Message_leftSideMessageBubble"]',
        '[class*="ChatMessage_messageRow"]',
        '[data-testid="user-message"]',
        '[data-testid="bot-message"]'
      ].join(", ");
      const isPoeUser = (el) => {
        const cls = String(el.className || "");
        const dt = (el.getAttribute("data-testid") || "").toLowerCase();
        return (
          cls.includes("rightSideMessageBubble") ||
          dt.includes("user") ||
          Boolean(el.querySelector('[class*="Message_rightSideMessageBubble"], [data-testid="user-message"]'))
        );
      };
      const raw = filterTopLevelMatches(document.querySelectorAll(POE_SELECTOR));
      if (raw.length > 0 && raw.some((el) => !isPoeUser(el))) {
        raw.forEach((el) => turns.push({ role: isPoeUser(el) ? "User" : "Assistant", el }));
      } else {
        const userEls = filterTopLevelMatches(
          document.querySelectorAll('[class*="Message_rightSideMessageBubble"], [data-testid="user-message"]')
        );
        turns.push(...fallbackTurnsFromUserElements(userEls, isPoeUser));
      }
    }

    if (turns.length === 0) {
      const main = document.querySelector("main") || document.body;
      filterTopLevelMatches(main.querySelectorAll("article")).forEach((art, idx) => {
        turns.push({ role: idx % 2 === 0 ? "User" : "Assistant", el: art });
      });
    }
    if (turns.length === 0) {
      // Last resort for unknown markup: the blocks directly inside <main>, labelled only when their
      // class names say who wrote them. Without such a signal nothing is captured, so non-chat pages
      // are never saved as conversations.
      turns.push(...genericTurnsFromMain());
    }
    return turns;
  }

  function genericTurnsFromMain() {
    const main = document.querySelector("main, [role=\"main\"]");
    if (!main) return [];
    const blocks = Array.from(main.children).filter(
      (el) => el.nodeType === 1 && !String(el.id || "").startsWith("aco-") && (el.textContent || "").trim().length >= 2
    );
    if (blocks.length < 2) return [];
    const signature = (el) =>
      `${el.className && el.className.baseVal === undefined ? el.className : ""} ${el.getAttribute("data-role") || ""} ${el.getAttribute("aria-label") || ""}`.toLowerCase();
    // Substring match on the lowercased class/role text, so hashed names such as "_msgUser_x9k2" still count.
    const isUserSig = (sig) => /user|human|query|request/.test(sig);
    const isAssistantSig = (sig) => /assistant|bot|model|response|answer|claude/.test(sig);
    const roles = blocks.map((el) => {
      const sig = signature(el);
      if (isUserSig(sig)) return "User";
      if (isAssistantSig(sig)) return "Assistant";
      return null;
    });
    if (roles.every((r) => r === null)) return [];
    return blocks.map((el, i) => ({ role: roles[i] || "Assistant", el }));
  }

  function extractMessagesAndAssets(platform) {
    const messages = [];
    const assets = [];
    const seenUrls = new Set();
    const assetCounter = { n: 0 };

    getTurnNodesAndRoles(platform).forEach(({ role, el }) => {
      const content = cleanToMarkdown(el);
      const turnAssets = extractAssetsFromNode(el, messages.length, seenUrls, assetCounter);
      if (content || turnAssets.length > 0) {
        messages.push({ role, content: content || "[Media / Attachment]" });
        assets.push(...turnAssets);
      }
    });

    return { messages, assets };
  }

  function extractTitle(platform, messages) {
    let docTitle = (document.title || "")
      .replace(/\s*[-|–]\s*(ChatGPT|Claude|Google Gemini|Gemini|Grok|Microsoft Copilot|Copilot|Perplexity|DeepSeek|Le Chat|Mistral|Poe).*$/i, "")
      .trim();
    if (!docTitle || /^(ChatGPT|Claude|Gemini|Grok|Microsoft Copilot|Copilot|Perplexity|DeepSeek|Le Chat|Mistral|Poe|New chat)$/i.test(docTitle)) {
      const firstUser = messages.find((m) => m.role === "User");
      if (firstUser) {
        docTitle = firstUser.content.replace(/[#*`>_]/g, "").split("\n")[0].slice(0, 72).trim();
      } else {
        docTitle = `Untitled ${platform.toUpperCase()} Chat`;
      }
    }
    return docTitle;
  }

  function captureCurrentChat() {
    const platform = detectPlatform();
    const { messages, assets } = extractMessagesAndAssets(platform);
    const title = extractTitle(platform, messages);
    return {
      id: getChatId(platform),
      platform,
      url: window.location.href,
      title,
      messages,
      assets
    };
  }

  // Fetch authenticated/blob/data media & ZIP files inside page context for ZIP export
  function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  async function fetchAssetAsBase64(asset) {
    const url = asset.url;
    if (!url) return null;

    // 1. Already a data URL
    if (url.startsWith("data:")) {
      const resp = await fetch(url);
      const buf = await resp.arrayBuffer();
      const mime = resp.headers.get("content-type") || "";
      return { base64: arrayBufferToBase64(buf), mime };
    }

    // 2. Fetch with page credentials (works for blob:, same-origin, and signed AI media/ZIP URLs)
    try {
      const resp = await fetch(url, { credentials: "include" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const buf = await resp.arrayBuffer();
      const mime = resp.headers.get("content-type") || "";
      return { base64: arrayBufferToBase64(buf), mime };
    } catch (_) {
      // 3. Fallback for cross-origin images already rendered in DOM via canvas
      if (asset.mediaType === "image") {
        try {
          const img = Array.from(document.querySelectorAll("img")).find(
            (el) => (el.currentSrc || el.src) === url
          );
          if (img && img.complete && img.naturalWidth > 0) {
            const canvas = document.createElement("canvas");
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;
            canvas.getContext("2d").drawImage(img, 0, 0);
            const dataUrl = canvas.toDataURL("image/png");
            const base64 = dataUrl.split(",")[1];
            return { base64, mime: "image/png" };
          }
        } catch (__) {}
      }
      return null;
    }
  }

  async function fetchAllAssets(assets = []) {
    const results = [];
    for (const asset of assets) {
      const fetched = await fetchAssetAsBase64(asset);
      results.push({
        ...asset,
        ok: Boolean(fetched),
        base64: fetched ? fetched.base64 : null,
        mime: fetched ? fetched.mime : ""
      });
    }
    return results;
  }

  function computeQuickHash(data) {
    const lastMsg = data.messages.length ? data.messages[data.messages.length - 1].content : "";
    return `${data.id}|${data.title}|${data.messages.length}|${(data.assets || []).length}|${lastMsg.length}|${lastMsg.slice(-40)}`;
  }

  // Wraps sendMessage so a reloaded extension (context invalidated) fails quietly.
  function sendUpsert(data) {
    if (teardownIfInvalid()) {
      return Promise.resolve({ ok: false, code: "CONTEXT_INVALIDATED" });
    }
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage({ type: "UPSERT_CHAT", payload: data }, (res) => {
          if (chrome.runtime && chrome.runtime.lastError) {
            resolve({ ok: false, code: "NO_RESPONSE", error: chrome.runtime.lastError.message });
            return;
          }
          resolve(res || { ok: false, code: "NO_RESPONSE" });
        });
      } catch (err) {
        teardownIfInvalid();
        resolve({ ok: false, code: "UNKNOWN", error: String(err) });
      }
    });
  }

  // ChatGPT temporary chats (?temporary-chat=true) are not saved: the user chose not to keep them.
  function isTemporaryChatPage() {
    if (detectPlatform() !== "chatgpt") return false;
    try {
      return new URL(window.location.href).searchParams.get("temporary-chat") === "true";
    } catch (_) {
      return false;
    }
  }

  function syncChatToStorage(notify = false) {
    if (isTemporaryChatPage()) {
      if (notify) showToast(t("toastTemporaryChat"));
      return Promise.resolve({ ok: false, skipped: "temporary" });
    }
    const data = captureCurrentChat();
    if (!data.messages || data.messages.length === 0) {
      if (notify) showToast(t("toastNoMessages"));
      return Promise.resolve({ ok: false });
    }
    const hash = computeQuickHash(data);
    if (!notify && hash === lastSavedHash) return Promise.resolve({ ok: true, skipped: true });

    return sendUpsert(data).then((res) => {
      // Only remember the hash after a successful save, so failed saves are retried.
      if (res && res.ok) lastSavedHash = hash;
      if (res && res.ok) showSavedStatus(new Date());
      if (notify) {
        if (res && res.ok) showToast(t("toastSaved", { title: data.title.slice(0, 30), count: data.messages.length }));
        else showToast(saveFailureText(res, t));
      }
      return res || { ok: false };
    });
  }

  function findInputElement(platform) {
    const selectors = {
      chatgpt: ["#prompt-textarea", 'textarea[data-id="root"]', 'div[contenteditable="true"]#prompt-textarea'],
      claude: ['div.ProseMirror[contenteditable="true"]', 'div[contenteditable="true"][data-placeholder]', "textarea"],
      gemini: ['div.ql-editor[contenteditable="true"]', 'rich-textarea div[contenteditable="true"]', "textarea"],
      grok: ['textarea[aria-label*="Grok" i]', 'div.ProseMirror[contenteditable="true"]', 'textarea[placeholder]', 'div[contenteditable="true"]', "textarea"],
      copilot: ['textarea#userInput', 'textarea[data-testid="composer-input"]', 'textarea[aria-label*="Copilot" i]', 'textarea[placeholder]', 'div[contenteditable="true"]', "textarea"],
      perplexity: ['[data-lexical-editor="true"][contenteditable="true"]', '#ask-input', 'textarea[placeholder*="Ask" i]', 'div[contenteditable="true"]', "textarea"],
      deepseek: ['#chat-input', 'textarea[placeholder*="DeepSeek" i]', 'textarea[placeholder]', 'div[contenteditable="true"]', "textarea"],
      mistral: ['textarea[placeholder*="Mistral" i]', 'textarea[placeholder*="Le Chat" i]', 'div.ProseMirror[contenteditable="true"]', 'textarea[placeholder]', 'div[contenteditable="true"]', "textarea"],
      poe: ['textarea[class*="GrowingTextArea"]', 'textarea[placeholder*="Talk" i]', 'textarea[placeholder]', 'div[contenteditable="true"]', "textarea"]
    };
    const list = selectors[platform] || ["textarea", 'div[contenteditable="true"]'];
    for (const sel of list) {
      const el = document.querySelector(sel);
      if (el) return el;
    }
    return null;
  }

  function getInputText(el) {
    if (!el) return "";
    return el.tagName === "TEXTAREA" || el.tagName === "INPUT"
      ? el.value || ""
      : el.innerText || el.textContent || "";
  }

  function insertPromptIntoPage(text, replaceSlashTrigger = false) {
    const input = findInputElement(detectPlatform());
    if (!input) return { ok: false, error: "Input box not found." };

    input.focus();
    const rawExisting = getInputText(input);
    const trimmedLeading = rawExisting.trimStart();
    const shouldReplaceSlash =
      replaceSlashTrigger &&
      trimmedLeading.startsWith("/") &&
      !trimmedLeading.includes("\n") &&
      trimmedLeading.length <= 40;

    if (input.tagName === "TEXTAREA" || input.tagName === "INPUT") {
      const existing = input.value || "";
      const hasDraft = !shouldReplaceSlash && existing.trim().length > 0;
      const next = shouldReplaceSlash
        ? text
        : hasDraft
        ? existing + (existing.endsWith("\n") ? "" : "\n") + text
        : text;
      const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value")?.set;
      if (setter) setter.call(input, next);
      else input.value = next;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    } else {
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(input);
      if (!shouldReplaceSlash) range.collapse(false);
      sel.removeAllRanges();
      sel.addRange(range);
      const hasDraft = !shouldReplaceSlash && rawExisting.trim().length > 0;
      const payload = (hasDraft ? "\n" : "") + text;
      let ok = false;
      try {
        ok = document.execCommand("insertText", false, payload);
      } catch (_) {}
      if (!ok) {
        input.textContent = shouldReplaceSlash ? text : (input.textContent || "") + payload;
      }
      input.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: payload }));
    }
    showToast(t("toastInserted"));
    return { ok: true };
  }

  // ---------- Inline /slash Prompt Autocomplete ----------
  let slashMenuEl = null;
  let slashMatches = [];
  let slashActiveIdx = 0;
  // Enter only picks a prompt after the user arrows into the list, so normal Enter still sends.
  let slashNavigated = false;

  function ensureSlashMenu() {
    if (slashMenuEl) return slashMenuEl;
    slashMenuEl = document.createElement("div");
    slashMenuEl.id = "aco-slash-menu";
    slashMenuEl.setAttribute("role", "listbox");
    slashMenuEl.setAttribute("aria-label", t("tabPrompts"));
    document.body.appendChild(slashMenuEl);
    return slashMenuEl;
  }

  function closeSlashMenu() {
    if (slashMenuEl) slashMenuEl.classList.remove("aco-open");
    const inputEl = findInputElement(detectPlatform());
    if (inputEl) {
      inputEl.removeAttribute("aria-activedescendant");
      inputEl.removeAttribute("aria-controls");
    }
    slashMatches = [];
    slashActiveIdx = 0;
    slashNavigated = false;
  }

  function extractVariables(template) {
    const matches = [...template.matchAll(/\{\{([^}]+)\}\}/g)];
    return [...new Set(matches.map((m) => m[1].trim()))];
  }

  function openInPageVarModal(promptObj) {
    const previouslyFocused = document.activeElement;
    let overlay = document.getElementById("aco-var-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "aco-var-overlay";
      document.body.appendChild(overlay);
    }
    const vars = extractVariables(promptObj.content);
    overlay.innerHTML = "";

    const dialog = document.createElement("div");
    dialog.className = "aco-var-dialog";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "aco-var-title");

    const h4 = document.createElement("h4");
    h4.id = "aco-var-title";
    h4.textContent = promptObj.title;
    dialog.appendChild(h4);

    const inputs = [];
    vars.forEach((v) => {
      const lbl = document.createElement("label");
      lbl.className = "aco-var-field";
      const span = document.createElement("span");
      span.textContent = String(v).replace(/[_-]+/g, " ").trim().replace(/^./, (ch) => ch.toUpperCase());
      const ta = document.createElement("textarea");
      ta.rows = 2;
      ta.placeholder = `${v}...`;
      ta.dataset.varName = v;
      lbl.appendChild(span);
      lbl.appendChild(ta);
      dialog.appendChild(lbl);
      inputs.push(ta);
    });

    const closeModal = (restoreFocus = true) => {
      overlay.classList.remove("aco-open");
      document.removeEventListener("keydown", onModalKeydown, true);
      if (restoreFocus) {
        const chatInput = findInputElement(detectPlatform());
        if (chatInput) chatInput.focus();
        else if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
      }
    };

    const actions = document.createElement("div");
    actions.className = "aco-var-actions";

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "aco-fab aco-secondary";
    cancelBtn.textContent = t("cancel");
    cancelBtn.addEventListener("click", () => closeModal(true));

    const insertBtn = document.createElement("button");
    insertBtn.type = "button";
    insertBtn.className = "aco-fab";
    insertBtn.textContent = t("insertIntoChat");
    insertBtn.addEventListener("click", () => {
      let filled = promptObj.content;
      const empty = [];
      inputs.forEach((inp) => {
        const value = inp.value.trim();
        if (value) filled = filled.split(`{{${inp.dataset.varName}}}`).join(value);
        else empty.push(inp.dataset.varName);
      });
      closeModal(false);
      if (empty.length) showToast(t("varsEmpty", { names: empty.join(", ") }));
      insertPromptIntoPage(filled, true);
    });

    actions.appendChild(cancelBtn);
    actions.appendChild(insertBtn);
    dialog.appendChild(actions);
    overlay.appendChild(dialog);

    const focusables = [...inputs, cancelBtn, insertBtn];
    function onModalKeydown(e) {
      if (!overlay.classList.contains("aco-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal(true);
      } else if (e.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onModalKeydown, true);

    overlay.classList.add("aco-open");
    if (focusables[0]) focusables[0].focus();
  }

  function applySlashPrompt(promptObj) {
    closeSlashMenu();
    const vars = extractVariables(promptObj.content);
    if (vars.length > 0) openInPageVarModal(promptObj);
    else insertPromptIntoPage(promptObj.content, true);
  }

  function renderSlashMenu(inputEl, query) {
    if (!hasAccess()) return closeSlashMenu();
    const q = query.toLowerCase();
    const availablePrompts = hasProAccess()
      ? cachedPrompts
      : cachedPrompts.slice(0, ACO_BILLING_CONFIG.FREE_LIMITS.maxPrompts);
    const localizedPrompts = availablePrompts.map((p) =>
      typeof acoLocalizePrompt === "function" ? acoLocalizePrompt(p, currentLang) : p
    );
    const localizedChains = hasProAccess()
      ? (cachedChains || []).map((ch) => {
          const loc = typeof acoLocalizeChain === "function" ? acoLocalizeChain(ch, currentLang) : ch;
          const steps = Array.isArray(loc.steps) ? loc.steps : [];
          return {
            id: loc.id,
            title: loc.title,
            category: loc.category || "",
            content: steps[0] || "",
            isChain: true,
            stepCount: steps.length
          };
        })
      : [];

    slashMatches = [...localizedPrompts, ...localizedChains]
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.category || "").toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q)
      )
      .slice(0, 8);

    if (slashMatches.length === 0) return closeSlashMenu();

    const menu = ensureSlashMenu();
    slashActiveIdx = Math.min(slashActiveIdx, slashMatches.length - 1);
    menu.innerHTML = "";

    const header = document.createElement("div");
    header.className = "aco-slash-header";
    header.innerHTML = `<span>${t("tabPrompts")}</span><span>↑↓ Enter · Esc</span>`;
    menu.appendChild(header);

    slashMatches.forEach((p, idx) => {
      const item = document.createElement("div");
      const optId = `aco-slash-opt-${idx}`;
      item.id = optId;
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", String(idx === slashActiveIdx));
      item.className = "aco-slash-item" + (idx === slashActiveIdx ? " aco-active" : "");
      const titleRow = document.createElement("div");
      titleRow.className = "aco-slash-title";
      const titleSpan = document.createElement("span");
      titleSpan.textContent = p.title;
      titleRow.appendChild(titleSpan);
      if (p.isChain && p.stepCount) {
        const chainSpan = document.createElement("span");
        chainSpan.className = "aco-slash-cat";
        chainSpan.textContent = t("chainStepsCount", { count: p.stepCount });
        titleRow.appendChild(chainSpan);
      } else if (p.category) {
        const catSpan = document.createElement("span");
        catSpan.className = "aco-slash-cat";
        catSpan.textContent = p.category;
        titleRow.appendChild(catSpan);
      }
      const preview = document.createElement("div");
      preview.className = "aco-slash-preview";
      preview.textContent = p.content.replace(/\s+/g, " ").slice(0, 80);
      item.appendChild(titleRow);
      item.appendChild(preview);
      item.addEventListener("mousedown", (e) => {
        e.preventDefault();
        applySlashPrompt(p);
      });
      menu.appendChild(item);
    });

    const rect = inputEl.getBoundingClientRect();
    menu.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - 336))}px`;
    menu.style.bottom = `${Math.max(16, window.innerHeight - rect.top + 8)}px`;
    menu.classList.add("aco-open");
    inputEl.setAttribute("aria-controls", "aco-slash-menu");
    inputEl.setAttribute("aria-activedescendant", `aco-slash-opt-${slashActiveIdx}`);
  }

  document.addEventListener(
    "input",
    (e) => {
      const target = e.target;
      const inputEl = findInputElement(detectPlatform());
      if (!inputEl || (target !== inputEl && !inputEl.contains(target))) return;
      slashNavigated = false;
      slashActiveIdx = 0;
      const text = getInputText(inputEl).trimStart();
      if (text.startsWith("/") && !text.includes("\n") && text.length <= 40) renderSlashMenu(inputEl, text.slice(1));
      else closeSlashMenu();
    },
    true
  );

  document.addEventListener(
    "keydown",
    (e) => {
      if (!slashMenuEl || !slashMenuEl.classList.contains("aco-open")) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        slashNavigated = true;
        slashActiveIdx = (slashActiveIdx + 1) % slashMatches.length;
        const inputEl = findInputElement(detectPlatform());
        if (inputEl) renderSlashMenu(inputEl, getInputText(inputEl).trimStart().slice(1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        slashNavigated = true;
        slashActiveIdx = (slashActiveIdx - 1 + slashMatches.length) % slashMatches.length;
        const inputEl = findInputElement(detectPlatform());
        if (inputEl) renderSlashMenu(inputEl, getInputText(inputEl).trimStart().slice(1));
      } else if ((e.key === "Enter" && !e.shiftKey && slashNavigated) || e.key === "Tab") {
        e.preventDefault();
        e.stopPropagation();
        if (slashMatches[slashActiveIdx]) applySlashPrompt(slashMatches[slashActiveIdx]);
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeSlashMenu();
      }
    },
    true
  );

  document.addEventListener("click", (e) => {
    if (slashMenuEl && !slashMenuEl.contains(e.target)) closeSlashMenu();
  });

  function showToast(msg) {
    let toast = document.getElementById("aco-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "aco-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("aco-visible");
    clearTimeout(window.__ACO_TOAST_TIMER__);
    window.__ACO_TOAST_TIMER__ = setTimeout(() => toast.classList.remove("aco-visible"), 2800);
  }

  function updateDockLabels() {
    const openBtn = document.getElementById("aco-open-btn");
    const saveBtn = document.getElementById("aco-save-btn");
    if (openBtn) openBtn.textContent = t("dockOrganizer");
    if (saveBtn) saveBtn.textContent = t("dockSaveChat");
  }

  // "Saved 10:42" line in the dock, so users can see captures are working.
  function localeForIntl(lang) {
    if (lang === "zh_CN") return "zh-CN";
    if (lang === "pt_BR") return "pt-BR";
    return lang;
  }
  function showSavedStatus(when) {
    const el = document.getElementById("aco-save-status");
    if (!el) return;
    let time;
    try {
      time = when.toLocaleTimeString(localeForIntl(currentLang), { hour: "2-digit", minute: "2-digit" });
    } catch (_) {
      time = when.toTimeString().slice(0, 5);
    }
    el.textContent = t("savedAt", { time });
  }

  // ---------- Live In-Thread Message Bookmarks & Minimap ----------
  let minimapCollapsed = false;
  let activeChatBookmarks = new Set();
  let lastMinimapSig = "";
  let liveTurnRecords = [];

  async function loadBookmarksForCurrentChat() {
    if (teardownIfInvalid()) return;
    const platform = detectPlatform();
    const chatId = getChatId(platform);
    try {
      const { chats = {} } = await chrome.storage.local.get("chats");
      const saved = chats[chatId];
      activeChatBookmarks = new Set(Array.isArray(saved && saved.bookmarks) ? saved.bookmarks : []);
    } catch (_) {
      activeChatBookmarks = new Set();
    }
  }

  async function toggleBookmarkForTurn(turnIndex) {
    if (teardownIfInvalid()) return;
    const platform = detectPlatform();
    const chatId = getChatId(platform);
    try {
      const data = await chrome.storage.local.get("chats");
      const chats = data.chats || {};
      if (!chats[chatId]) {
        const captured = captureCurrentChat();
        if (!captured.messages.length) return;
        await new Promise((resolve) => {
          chrome.runtime.sendMessage({ type: "UPSERT_CHAT", payload: captured }, () => resolve());
        });
      }
      const fresh = await chrome.storage.local.get("chats");
      const freshChats = fresh.chats || {};
      if (!freshChats[chatId]) return;
      const set = new Set(Array.isArray(freshChats[chatId].bookmarks) ? freshChats[chatId].bookmarks : []);
      const added = !set.has(turnIndex);
      if (added) set.add(turnIndex);
      else set.delete(turnIndex);
      freshChats[chatId].bookmarks = Array.from(set).sort((a, b) => a - b);
      await chrome.storage.local.set({ chats: freshChats });
      activeChatBookmarks = set;
      lastMinimapSig = "";
      refreshLiveMinimap();
      showToast(t(added ? "toastTurnBookmarked" : "toastTurnUnbookmarked", { num: turnIndex + 1 }));
    } catch (_) {
      teardownIfInvalid();
    }
  }

  function ensureMinimapElements() {
    let wrap = document.getElementById("aco-minimap");
    if (!wrap) {
      wrap = document.createElement("aside");
      wrap.id = "aco-minimap";
      wrap.setAttribute("aria-label", t("minimapTitle"));

      const header = document.createElement("button");
      header.type = "button";
      header.className = "aco-mm-header";
      header.addEventListener("click", async () => {
        minimapCollapsed = !minimapCollapsed;
        wrap.classList.toggle("aco-mm-collapsed", minimapCollapsed);
        if (!teardownIfInvalid()) {
          try {
            const { settings = {} } = await chrome.storage.local.get("settings");
            await chrome.storage.local.set({ settings: { ...settings, minimapCollapsed } });
          } catch (_) {}
        }
      });

      const rail = document.createElement("div");
      rail.className = "aco-mm-rail";
      rail.setAttribute("role", "navigation");
      rail.setAttribute("aria-label", t("minimapTitle"));

      wrap.appendChild(header);
      wrap.appendChild(rail);
      document.body.appendChild(wrap);
    }

    let tip = document.getElementById("aco-mm-tooltip");
    if (!tip) {
      tip = document.createElement("div");
      tip.id = "aco-mm-tooltip";
      tip.setAttribute("role", "tooltip");
      document.body.appendChild(tip);
    }
    return { wrap, tip };
  }

  function updateMinimapActiveTick() {
    const rail = document.querySelector("#aco-minimap .aco-mm-rail");
    if (!rail || liveTurnRecords.length === 0) return;
    const midY = window.innerHeight * 0.42;
    let activeIdx = 0;
    let bestDist = Infinity;
    liveTurnRecords.forEach((rec, idx) => {
      if (!rec.el || !rec.el.isConnected) return;
      const rect = rec.el.getBoundingClientRect();
      const center = rect.top + Math.min(rect.height, 260) * 0.4;
      const dist = Math.abs(center - midY);
      if (dist < bestDist) {
        bestDist = dist;
        activeIdx = idx;
      }
    });
    rail.querySelectorAll(".aco-mm-tick").forEach((btn, idx) => {
      btn.classList.toggle("aco-mm-active", idx === activeIdx);
    });
  }

  function refreshLiveMinimap() {
    if (teardownIfInvalid()) return;
    const platform = detectPlatform();
    if (platform === "unknown") return;

    const rawTurns = getTurnNodesAndRoles(platform);
    const records = [];
    rawTurns.forEach(({ role, el }) => {
      const content = cleanToMarkdown(el);
      if (content || el.querySelector("img, svg, video, audio, a[href]")) {
        records.push({ role, el, preview: (content || "[Media]").replace(/\s+/g, " ").slice(0, 110) });
      }
    });
    liveTurnRecords = records;

    const { wrap, tip } = ensureMinimapElements();
    if (records.length < 2) {
      wrap.hidden = true;
      tip.classList.remove("aco-open");
      return;
    }

    wrap.hidden = false;
    wrap.classList.toggle("aco-mm-collapsed", minimapCollapsed);
    wrap.setAttribute("aria-label", t("minimapTitle"));

    const bmSorted = Array.from(activeChatBookmarks).filter((i) => i >= 0 && i < records.length);
    const sig = `${records.length}:${bmSorted.join(",")}:${currentLang}`;
    if (sig === lastMinimapSig) {
      updateMinimapActiveTick();
      return;
    }
    lastMinimapSig = sig;

    const header = wrap.querySelector(".aco-mm-header");
    header.innerHTML = bmSorted.length > 0
      ? `<span class="aco-mm-bm-badge">★ ${bmSorted.length}</span><span>· ${records.length}</span>`
      : `<span>≡ ${records.length}</span>`;
    header.title = t("minimapTitle");

    // Inject subtle hover bookmark star buttons on each live message turn
    records.forEach((rec, idx) => {
      const el = rec.el;
      if (!el || !el.isConnected) return;
      if (getComputedStyle(el).position === "static") {
        el.classList.add("aco-turn-anchor");
      }
      let starBtn = el.querySelector(":scope > .aco-turn-star");
      if (!starBtn) {
        starBtn = document.createElement("button");
        starBtn.type = "button";
        starBtn.className = "aco-turn-star";
        el.appendChild(starBtn);
      }
      const isBm = activeChatBookmarks.has(idx);
      starBtn.textContent = isBm ? "★" : "☆";
      starBtn.classList.toggle("aco-bookmarked", isBm);
      const aria = isBm ? t("unbookmarkTurn") : t("bookmarkTurn");
      starBtn.setAttribute("aria-label", aria);
      starBtn.title = aria;
      starBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleBookmarkForTurn(idx);
      };
    });

    const rail = wrap.querySelector(".aco-mm-rail");
    rail.innerHTML = "";
    records.forEach((rec, idx) => {
      const isBm = activeChatBookmarks.has(idx);
      const tick = document.createElement("button");
      tick.type = "button";
      tick.className = `aco-mm-tick ${rec.role === "User" ? "aco-mm-user" : "aco-mm-assistant"}${isBm ? " aco-mm-bookmarked" : ""}`;
      const turnTitle = t("minimapTurnLabel", { num: idx + 1, role: rec.role });
      tick.setAttribute("aria-label", `${isBm ? "★ " : ""}${turnTitle}: ${rec.preview}`);

      const showTip = () => {
        const rect = tick.getBoundingClientRect();
        tip.innerHTML = `
          <div class="aco-mm-tip-head">
            <span>${turnTitle}</span>
            ${isBm ? '<span class="aco-mm-star-tag">★</span>' : ""}
          </div>
          <div class="aco-mm-tip-body">${rec.preview.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</div>
        `;
        tip.style.top = `${Math.max(12, Math.min(window.innerHeight - 76, rect.top - 14))}px`;
        tip.classList.add("aco-open");
      };
      const hideTip = () => tip.classList.remove("aco-open");

      tick.addEventListener("mouseenter", showTip);
      tick.addEventListener("focus", showTip);
      tick.addEventListener("mouseleave", hideTip);
      tick.addEventListener("blur", hideTip);
      tick.addEventListener("click", () => {
        hideTip();
        if (rec.el && rec.el.isConnected) {
          rec.el.scrollIntoView({ behavior: "smooth", block: "center" });
          rec.el.classList.remove("aco-turn-pulse");
          void rec.el.offsetWidth;
          rec.el.classList.add("aco-turn-pulse");
          setTimeout(() => rec.el && rec.el.classList.remove("aco-turn-pulse"), 1400);
        }
      });
      rail.appendChild(tick);
    });

    updateMinimapActiveTick();
  }

  let minimapScrollTicking = false;
  window.addEventListener("scroll", () => {
    if (minimapScrollTicking) return;
    minimapScrollTicking = true;
    requestAnimationFrame(() => {
      minimapScrollTicking = false;
      updateMinimapActiveTick();
    });
  }, { passive: true, capture: true });

  function mountDock() {
    if (document.getElementById("aco-floating-dock")) return;
    const dock = document.createElement("div");
    dock.id = "aco-floating-dock";
    if (dockCollapsed) dock.classList.add("aco-collapsed");

    const actions = document.createElement("div");
    actions.className = "aco-dock-actions";

    const openBtn = document.createElement("button");
    openBtn.id = "aco-open-btn";
    openBtn.className = "aco-fab";
    openBtn.textContent = t("dockOrganizer");
    openBtn.addEventListener("click", () => {
      if (teardownIfInvalid()) {
        showToast(t("openSupportedTab"));
        return;
      }
      try {
        chrome.runtime.sendMessage({ type: "OPEN_SIDE_PANEL" }, () => {
          void (chrome.runtime && chrome.runtime.lastError);
        });
      } catch (_) {
        teardownIfInvalid();
      }
    });

    const saveBtn = document.createElement("button");
    saveBtn.id = "aco-save-btn";
    saveBtn.className = "aco-fab aco-secondary";
    saveBtn.textContent = t("dockSaveChat");
    saveBtn.addEventListener("click", () => syncChatToStorage(true));

    actions.appendChild(openBtn);
    actions.appendChild(saveBtn);

    const saveStatus = document.createElement("div");
    saveStatus.id = "aco-save-status";
    saveStatus.className = "aco-save-status";
    saveStatus.setAttribute("role", "status");
    saveStatus.setAttribute("aria-live", "polite");

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "aco-collapse-btn";
    toggleBtn.textContent = dockCollapsed ? "+" : "–";
    toggleBtn.setAttribute("aria-expanded", String(!dockCollapsed));
    toggleBtn.setAttribute("aria-label", dockCollapsed ? t("ariaExpandDock") : t("ariaCollapseDock"));
    toggleBtn.addEventListener("click", async () => {
      dockCollapsed = !dockCollapsed;
      dock.classList.toggle("aco-collapsed", dockCollapsed);
      toggleBtn.textContent = dockCollapsed ? "+" : "–";
      toggleBtn.setAttribute("aria-expanded", String(!dockCollapsed));
      toggleBtn.setAttribute("aria-label", dockCollapsed ? t("ariaExpandDock") : t("ariaCollapseDock"));
      if (teardownIfInvalid()) return;
      try {
        const { settings = {} } = await chrome.storage.local.get("settings");
        await chrome.storage.local.set({ settings: { ...settings, dockCollapsed } });
      } catch (_) {
        teardownIfInvalid();
      }
    });

    dock.appendChild(actions);
    dock.appendChild(saveStatus);
    dock.appendChild(toggleBtn);
    document.body.appendChild(dock);
  }

  function scheduleAutoSync() {
    if (teardownIfInvalid()) return;
    refreshLiveMinimap();
    clearTimeout(observerTimer);
    observerTimer = setTimeout(() => {
      if (teardownIfInvalid()) return;
      // Automatic saves stop when the user has turned auto-save off. Index Chat (notify=true) is unaffected.
      chrome.storage.local.get(["settings"], (d) => {
        if (d && d.settings && d.settings.autoSave === false) return;
        syncChatToStorage(false);
      });
    }, 3500);
  }

  function startObserver() {
    if (teardownIfInvalid()) return;
    const target = document.querySelector("main") || document.body;
    // Re-attach if the site replaced its <main> element; otherwise auto-save silently stops.
    if (observer && target === observedTarget) return;
    if (observer) observer.disconnect();
    observedTarget = target;
    observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.target && m.target.id && String(m.target.id).startsWith("aco-")) return;
      }
      scheduleAutoSync();
    });
    observer.observe(target, { childList: true, subtree: true, characterData: true });
  }

  function consumePendingHandoff(pending) {
    const activePlatform = detectPlatform();
    if (!pending || pending.platform !== activePlatform) return;
    if (!pending.text || (pending.expiresAt && Date.now() > pending.expiresAt)) {
      chrome.storage.local.remove("pendingHandoff").catch(() => {});
      return;
    }
    chrome.storage.local.remove("pendingHandoff").catch(() => {});

    let attempts = 0;
    const maxAttempts = 34; // ~12 seconds for SPA composer hydration
    const tryInject = () => {
      if (teardownIfInvalid()) return;
      const input = findInputElement(activePlatform);
      if (input) {
        const res = insertPromptIntoPage(pending.text);
        if (res && res.ok) {
          showToast(t("toastHandoffInserted"), 4200);
          return;
        }
      }
      attempts++;
      if (attempts < maxAttempts) {
        setTimeout(tryInject, 350);
      }
    };
    setTimeout(tryInject, 650);
  }

  chrome.storage.local.get(["prompts", "chains", "settings", "billing", "pendingHandoff"], async (data) => {
    cachedPrompts = data.prompts || [];
    cachedChains = data.chains || [];
    currentBilling = data.billing || {};
    dockCollapsed = Boolean(data.settings && data.settings.dockCollapsed);
    minimapCollapsed = Boolean(data.settings && data.settings.minimapCollapsed);
    if (data.settings && data.settings.language && ACO_TRANSLATIONS[data.settings.language]) {
      currentLang = data.settings.language;
    }
    mountDock();
    await loadBookmarksForCurrentChat();
    refreshLiveMinimap();
    startObserver();
    if (data.pendingHandoff) consumePendingHandoff(data.pendingHandoff);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.prompts) cachedPrompts = changes.prompts.newValue || [];
    if (changes.chains) cachedChains = changes.chains.newValue || [];
    if (changes.billing) currentBilling = changes.billing.newValue || {};
    if (changes.chats) {
      loadBookmarksForCurrentChat().then(() => {
        lastMinimapSig = "";
        refreshLiveMinimap();
      });
    }
    if (changes.settings && changes.settings.newValue) {
      dockCollapsed = Boolean(changes.settings.newValue.dockCollapsed);
      minimapCollapsed = Boolean(changes.settings.newValue.minimapCollapsed);
      if (changes.settings.newValue.language && ACO_TRANSLATIONS[changes.settings.newValue.language]) {
        currentLang = changes.settings.newValue.language;
        updateDockLabels();
        lastMinimapSig = "";
        refreshLiveMinimap();
      }
      const dock = document.getElementById("aco-floating-dock");
      if (dock) {
        dock.classList.toggle("aco-collapsed", dockCollapsed);
        const btn = dock.querySelector(".aco-collapse-btn");
        if (btn) btn.textContent = dockCollapsed ? "+" : "–";
      }
    }
  });

  let lastUrl = window.location.href;
  urlPollInterval = setInterval(() => {
    if (teardownIfInvalid()) return;
    window.__ACO_HEARTBEAT__ = Date.now();
    startObserver();
    if (window.location.href !== lastUrl) {
      const prevPlatform = detectPlatform();
      const prevId = getChatIdForUrl(prevPlatform, lastUrl);
      const isTransientNewId = (id) =>
        /^([a-z]+):(home|new|app|chat|search|i\/grok)$/i.test(String(id || ""));
      lastUrl = window.location.href;
      lastSavedHash = "";
      lastMinimapSig = "";
      const nextId = getChatId(prevPlatform);
      if (isTransientNewId(prevId) && nextId && !isTransientNewId(nextId) && prevId !== nextId && !teardownIfInvalid()) {
        chrome.storage.local.get("chats", (res) => {
          const chats = (res && res.chats) || {};
          if (chats[prevId] && !chats[nextId]) {
            chats[nextId] = { ...chats[prevId], id: nextId, url: window.location.href };
            delete chats[prevId];
            chrome.storage.local.set({ chats });
          } else if (chats[prevId] && chats[nextId]) {
            delete chats[prevId];
            chrome.storage.local.set({ chats });
          }
        });
      }
      loadBookmarksForCurrentChat().then(() => refreshLiveMinimap());
      scheduleAutoSync();
    }
  }, 1500);

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.type === "PING") {
      sendResponse({ ok: true });
      return false;
    }
    if (message.type === "CAPTURE_ACTIVE_CHAT") {
      sendResponse({ ok: true, data: captureCurrentChat() });
      return false;
    }
    if (message.type === "FETCH_MEDIA_ASSETS") {
      fetchAllAssets(message.payload.assets || [])
        .then((assets) => sendResponse({ ok: true, assets }))
        .catch((err) => sendResponse({ ok: false, error: err.message }));
      return true;
    }
    if (message.type === "INSERT_PROMPT") {
      sendResponse(insertPromptIntoPage(message.payload.text));
      return false;
    }
    if (message.type === "TRIGGER_SYNC_FROM_COMMAND") {
      syncChatToStorage(true);
      sendResponse({ ok: true });
      return false;
    }
    return false;
  });
})();
