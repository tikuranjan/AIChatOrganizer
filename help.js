// AI Chat Organizer v1.5.12 — 14-Language Offline Help Page Controller

(function () {
  let currentLang = typeof detectDefaultLocale === "function" ? detectDefaultLocale() : "en";
  let searchQuery = "";

  function sectionMatchesQuery(sec, q) {
    if (!q) return true;
    const parts = [
      sec.title || "",
      sec.intro || "",
      sec.tip || "",
      ...(sec.bullets || []),
      ...((sec.table && sec.table.headers) || []),
      ...(((sec.table && sec.table.rows) || []).flat())
    ];
    return parts.join(" ").toLowerCase().includes(q);
  }

  function renderHelpPage(lang) {
    currentLang = ACO_TRANSLATIONS[lang] ? lang : "en";
    const uiDict = ACO_TRANSLATIONS[currentLang] || ACO_TRANSLATIONS.en;
    const helpData = acoGetHelpContent(currentLang);

    document.documentElement.lang = currentLang.replace("_", "-");
    document.documentElement.dir = uiDict.dir || "ltr";

    const appTitle = acoT(currentLang, "appTitle");
    const helpHeading = acoT(currentLang, "helpHeading");
    document.title = `${appTitle} — ${helpHeading}`;

    document.getElementById("help-app-title").textContent = appTitle;
    document.getElementById("help-subtitle").textContent = helpHeading;
    document.getElementById("help-logo").setAttribute("alt", acoT(currentLang, "ariaLogo"));
    document.getElementById("help-skip-link").textContent = helpData.skipLink;
    document.getElementById("help-toc-title").textContent = helpData.tocTitle;
    document.getElementById("help-toc-nav").setAttribute("aria-label", helpData.ariaToc);
    document.getElementById("help-version-pill").textContent = helpData.offlineBadge;

    const searchInput = document.getElementById("help-search-input");
    searchInput.placeholder = acoT(currentLang, "helpSearchPlaceholder");
    searchInput.setAttribute("aria-label", acoT(currentLang, "helpSearchPlaceholder"));

    const printBtn = document.getElementById("help-print-btn");
    printBtn.textContent = acoT(currentLang, "helpPrintBtn");

    const langSelect = document.getElementById("help-lang-select");
    langSelect.setAttribute("aria-label", acoT(currentLang, "ariaLanguage"));
    langSelect.value = currentLang;

    const q = searchQuery.trim().toLowerCase();
    const visibleSections = helpData.sections.filter((s) => sectionMatchesQuery(s, q));

    const tocList = document.getElementById("help-toc-list");
    tocList.innerHTML = visibleSections
      .map((s) => `<li><a href="#${s.id}">${s.title.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</a></li>`)
      .join("");

    const mainEl = document.getElementById("main-guide");
    if (visibleSections.length === 0) {
      mainEl.innerHTML = `<section class="section-card"><p>${acoT(currentLang, "helpNoMatches")}</p></section>`;
      return;
    }

    mainEl.innerHTML = visibleSections
      .map(
        (s) => `
        <section id="${s.id}" class="section-card">
          <h2>${s.title.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</h2>
          ${acoRenderHelpSectionInner(s)}
        </section>`
      )
      .join("");
  }

  function populateLangSelect() {
    const sel = document.getElementById("help-lang-select");
    sel.innerHTML = Object.entries(ACO_TRANSLATIONS)
      .map(([code, d]) => `<option value="${code}">${d.langName}</option>`)
      .join("");
    sel.addEventListener("change", async (e) => {
      const next = e.target.value;
      renderHelpPage(next);
      try {
        const { settings = {} } = await chrome.storage.local.get("settings");
        await chrome.storage.local.set({ settings: { ...settings, language: next } });
      } catch (_) {}
    });
  }

  async function init() {
    populateLangSelect();
    document.getElementById("help-search-input").addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
      renderHelpPage(currentLang);
    });
    document.getElementById("help-print-btn").addEventListener("click", () => {
      window.print();
    });

    try {
      const data = await chrome.storage.local.get("settings");
      if (data.settings && data.settings.language && ACO_TRANSLATIONS[data.settings.language]) {
        currentLang = data.settings.language;
      }
    } catch (_) {}
    renderHelpPage(currentLang);

    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === "local" && changes.settings && changes.settings.newValue && changes.settings.newValue.language) {
          renderHelpPage(changes.settings.newValue.language);
        }
      });
    }
  }

  init();
})();
