(function () {
  "use strict";

  const THEME_KEY = "sinhsac-theme";
  const GTM_ID = "GTM-K5X6ZVZL";
  const GOATCOUNTER_BASE = "https://sinhsac.goatcounter.com";

  function initGoogleTagManager() {
    if (window.__sinhsacGtmLoaded) return;
    if (document.querySelector('script[src*="googletagmanager.com/gtm.js?id=' + GTM_ID + '"]')) {
      window.__sinhsacGtmLoaded = true;
      return;
    }
    window.__sinhsacGtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    const firstScript = document.getElementsByTagName("script")[0];
    const gtmScript = document.createElement("script");
    gtmScript.async = true;
    gtmScript.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(gtmScript, firstScript);
    } else if (document.head) {
      document.head.appendChild(gtmScript);
    }
  }

  function getGoatCounterPath(fallbackPath) {
    let p = fallbackPath;
    if (!p) {
      let loc = window.location;
      const canonical = document.querySelector('link[rel="canonical"][href]');
      if (canonical) {
        const a = document.createElement("a");
        a.href = canonical.href;
        if (a.hostname.replace(/^www\./, "") === window.location.hostname.replace(/^www\./, "")) {
          loc = a;
        }
      }
      p = loc.pathname || "/";
    }
    if (/\/guide\.html$/i.test(p)) {
      const repo = (new URLSearchParams(window.location.search).get("repo") || "").replace(/[^a-zA-Z0-9._-]/g, "");
      if (repo) return "/guide/" + repo;
    }
    return p;
  }

  function initGoatCounter() {
    if (window.__sinhsacGcLoaded) return;
    window.__sinhsacGcLoaded = true;
    window.goatcounter = window.goatcounter || {};
    if (!window.goatcounter.path) {
      window.goatcounter.path = function (p) {
        return getGoatCounterPath(p);
      };
    }
    if (document.querySelector("script[data-goatcounter]")) return;
    const gcScript = document.createElement("script");
    gcScript.setAttribute("data-goatcounter", GOATCOUNTER_BASE + "/count");
    gcScript.async = true;
    gcScript.src = "https://gc.zgo.at/count.js";
    (document.head || document.body || document.documentElement).appendChild(gcScript);
  }

  initGoogleTagManager();
  initGoatCounter();

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {
      // ignore storage errors
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {
      // ignore
    }
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      btn.innerHTML = theme === "dark" ? sunIcon() : moonIcon();
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sunIcon() {
    return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  }

  function moonIcon() {
    return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function githubIcon() {
    return '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>';
  }

  function searchIcon() {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';
  }

  function menuIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  }

  function chevronIcon() {
    return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
  }

  function eyeIcon() {
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';
  }

  function renderHeader(catalog, currentRepo) {
    const host = document.getElementById("site-header");
    if (!host) return;

    const flagship = catalog.projects.filter((p) => p.hasDedicatedDocs);
    const homeUrl = catalog.getHubHomeUrl();
    const isHub = document.body.getAttribute("data-page") === "hub";
    const allReposAnchor = isHub ? "#directory" : homeUrl + "#directory";

    const flagshipItems = flagship
      .map(
        (p) => `
        <li>
          <a class="dropdown-link" href="${escapeHtml(catalog.getGuideUrl(p))}">
            <span class="dropdown-link-title">
              <span>${escapeHtml(p.title)}</span>
              <span class="doc-badge">${escapeHtml(p.language)}</span>
            </span>
            <span class="dropdown-link-desc">${escapeHtml(p.tagline)}</span>
          </a>
        </li>`
      )
      .join("");

    const catItems = catalog.categories
      .filter((c) => c.id !== "flagship")
      .map((c) => {
        const count = catalog.projects.filter((p) => p.category === c.id).length;
        return `
        <li>
          <a class="dropdown-link" href="${escapeHtml(homeUrl + "#cat-" + c.id)}">
            <span class="dropdown-link-title">
              <span>${escapeHtml(c.label)}</span>
              <span class="doc-badge subtle">${count}</span>
            </span>
            <span class="dropdown-link-desc">${escapeHtml(c.description)}</span>
          </a>
        </li>`;
      })
      .join("");

    const ecoApps = catalog.ecosystem.apps
      .map(
        (a) => `
        <li>
          <a class="dropdown-link" href="${escapeHtml(a.url)}" target="_blank" rel="noopener">
            <span class="dropdown-link-title">
              <span>${escapeHtml(a.name)}</span>
              <span class="doc-badge subtle">${escapeHtml(a.badge)}</span>
            </span>
            <span class="dropdown-link-desc">${escapeHtml(a.description)}</span>
          </a>
        </li>`
      )
      .join("");

    const ecoPkgs = catalog.ecosystem.packages
      .map(
        (pkg) => `
        <li>
          <a class="dropdown-link" href="${escapeHtml(pkg.url)}" target="_blank" rel="noopener">
            <span class="dropdown-link-title">
              <span>${escapeHtml(pkg.name)}</span>
              <span class="doc-badge subtle">${escapeHtml(pkg.badge)}</span>
            </span>
            <span class="dropdown-link-desc">${escapeHtml(pkg.description)}</span>
          </a>
        </li>`
      )
      .join("");

    host.className = "site-header";
    host.innerHTML = `
      <div class="header-inner">
        <div class="header-left">
          <a class="brand-link" href="${escapeHtml(homeUrl)}">
            <span class="brand-mark">S</span>
            <span>sinhsac</span>
          </a>
          <span class="brand-sub">Docs &amp; Projects</span>
          <nav class="header-nav" aria-label="Primary navigation">
            <div class="nav-item" data-dropdown>
              <button type="button" class="nav-btn" aria-expanded="false">
                Projects ${chevronIcon()}
              </button>
              <div class="nav-dropdown">
                <div>
                  <div class="dropdown-col-title">Dedicated Guides (${flagship.length})</div>
                  <ul class="dropdown-list">${flagshipItems}</ul>
                </div>
                <div>
                  <div class="dropdown-col-title">Browse Catalog (${catalog.projects.length} Repos)</div>
                  <ul class="dropdown-list">
                    <li>
                      <a class="dropdown-link" href="${escapeHtml(allReposAnchor)}">
                        <span class="dropdown-link-title">
                          <span>All Repositories</span>
                          <span class="doc-badge">${catalog.projects.length}</span>
                        </span>
                        <span class="dropdown-link-desc">Filter and open documentation for every public sinhsac repository.</span>
                      </a>
                    </li>
                    ${catItems}
                  </ul>
                </div>
              </div>
            </div>

            <div class="nav-item" data-dropdown>
              <button type="button" class="nav-btn" aria-expanded="false">
                Ecosystem ${chevronIcon()}
              </button>
              <div class="nav-dropdown eco-dropdown">
                <div>
                  <div class="dropdown-col-title">Web Apps (${catalog.ecosystem.apps.length})</div>
                  <ul class="dropdown-list">${ecoApps}</ul>
                </div>
                <div>
                  <div class="dropdown-col-title">Open-Source Packages (${catalog.ecosystem.packages.length})</div>
                  <ul class="dropdown-list">${ecoPkgs}</ul>
                </div>
              </div>
            </div>

            <a class="nav-btn" href="${escapeHtml(allReposAnchor)}">Directory</a>
          </nav>
        </div>

        <div class="header-right">
          <button type="button" class="search-trigger" id="open-search-btn" aria-label="Search repositories and guides">
            ${searchIcon()}
            <span class="search-label">Search docs...</span>
            <span class="kbd">Ctrl K</span>
          </button>
          <button type="button" class="icon-btn" id="theme-toggle-btn" title="Toggle theme"></button>
          <a class="icon-btn" href="https://github.com/sinhsac" target="_blank" rel="noopener" title="GitHub Profile" aria-label="sinhsac on GitHub">
            ${githubIcon()}
          </a>
          <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-btn" aria-label="Open navigation menu">
            ${menuIcon()}
          </button>
        </div>
      </div>
    `;

    // Dropdown toggles
    const dropdownItems = host.querySelectorAll("[data-dropdown]");
    dropdownItems.forEach((item) => {
      const btn = item.querySelector(".nav-btn");
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = item.classList.contains("open");
        dropdownItems.forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".nav-btn").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", () => {
      dropdownItems.forEach((item) => {
        item.classList.remove("open");
        item.querySelector(".nav-btn").setAttribute("aria-expanded", "false");
      });
    });

    // Theme toggle
    const themeBtn = document.getElementById("theme-toggle-btn");
    applyTheme(getPreferredTheme());
    themeBtn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    // Mobile drawer
    renderMobileDrawer(catalog, currentRepo);
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (mobileBtn && drawer) {
      mobileBtn.addEventListener("click", () => {
        drawer.classList.toggle("open");
      });
    }
  }

  function buildSidebarMarkup(catalog, currentRepo) {
    const flagship = catalog.projects.filter((p) => p.hasDedicatedDocs);
    const others = catalog.projects.filter((p) => !p.hasDedicatedDocs);
    const isOtherActive = others.some((p) => p.repo.toLowerCase() === (currentRepo || "").toLowerCase());

    const flagshipLinks = flagship
      .map((p) => {
        const active = (currentRepo || "").toLowerCase() === p.repo.toLowerCase() ? " active" : "";
        return `<li><a class="sidebar-link${active}" href="${escapeHtml(catalog.getGuideUrl(p))}"><span>${escapeHtml(p.title)}</span></a></li>`;
      })
      .join("");

    const otherLinks = others
      .map((p) => {
        const active = (currentRepo || "").toLowerCase() === p.repo.toLowerCase() ? " active" : "";
        return `<li><a class="sidebar-link${active}" href="${escapeHtml(catalog.getGuideUrl(p))}"><span>${escapeHtml(p.repo)}</span></a></li>`;
      })
      .join("");

    const ecoLinks = catalog.ecosystem.apps
      .map(
        (a) =>
          `<li><a class="sidebar-link" href="${escapeHtml(a.url)}" target="_blank" rel="noopener"><span>${escapeHtml(a.name)}</span><span>↗</span></a></li>`
      )
      .join("");

    return `
      <div class="sidebar-group">
        <div class="sidebar-heading">Portal</div>
        <ul class="sidebar-list">
          <li><a class="sidebar-link" href="${escapeHtml(catalog.getHubHomeUrl())}"><span>← All Projects Hub</span></a></li>
        </ul>
      </div>
      <div class="sidebar-group">
        <div class="sidebar-heading">Dedicated Guides</div>
        <ul class="sidebar-list">${flagshipLinks}</ul>
      </div>
      <div class="sidebar-group">
        <details class="sidebar-details"${isOtherActive ? " open" : ""}>
          <summary><span>More Repositories (${others.length})</span><span>▾</span></summary>
          <ul class="sidebar-list">${otherLinks}</ul>
        </details>
      </div>
      <div class="sidebar-group">
        <details class="sidebar-details">
          <summary><span>Ecosystem Apps (${catalog.ecosystem.apps.length})</span><span>▾</span></summary>
          <ul class="sidebar-list">${ecoLinks}</ul>
        </details>
      </div>
    `;
  }

  function renderSidebar(catalog, currentRepo) {
    const sidebar = document.getElementById("docs-sidebar");
    if (!sidebar) return;
    sidebar.className = "docs-sidebar";
    sidebar.setAttribute("aria-label", "Documentation navigation");
    sidebar.innerHTML = buildSidebarMarkup(catalog, currentRepo);
  }

  function renderMobileDrawer(catalog, currentRepo) {
    let drawer = document.getElementById("mobile-drawer");
    if (!drawer) {
      drawer = document.createElement("div");
      drawer.id = "mobile-drawer";
      drawer.className = "mobile-drawer";
      document.body.appendChild(drawer);
    }
    drawer.innerHTML = buildSidebarMarkup(catalog, currentRepo);
  }

  function renderFooter(catalog) {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="footer-inner">
        <div class="footer-meta">
          <span><strong>sinhsac.github.io</strong> — Open-source documentation hub &amp; project guides.</span>
          <span class="footer-views" id="footer-visitor-count" hidden></span>
        </div>
        <div class="footer-links">
          <a href="${escapeHtml(catalog.getHubHomeUrl())}">Home</a>
          <a href="https://github.com/sinhsac" target="_blank" rel="noopener">GitHub</a>
          <a href="https://mdhelper.github.io/" target="_blank" rel="noopener">MD Helper</a>
          <a href="https://hotroso.github.io/" target="_blank" rel="noopener">Hotroso</a>
        </div>
      </div>
    `;
  }

  function fetchGoatCounterJson(path) {
    return fetch(GOATCOUNTER_BASE + "/counter/" + encodeURIComponent(path) + ".json")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null);
  }

  function loadVisitorCounts() {
    const footerEl = document.getElementById("footer-visitor-count");
    const hubStatsEl = document.getElementById("hub-stats");
    if (!footerEl && !hubStatsEl) return;

    const pagePath = getGoatCounterPath();
    Promise.all([fetchGoatCounterJson(pagePath), fetchGoatCounterJson("TOTAL")]).then(([pageData, totalData]) => {
      const pageCount = pageData && pageData.count ? String(pageData.count) : "";
      const totalCount = totalData && totalData.count ? String(totalData.count) : "";
      if (!pageCount && !totalCount) return;

      if (footerEl) {
        const parts = [];
        if (pageCount) parts.push(`Page: <strong>${escapeHtml(pageCount)}</strong>`);
        if (totalCount) parts.push(`Total: <strong>${escapeHtml(totalCount)}</strong>`);
        footerEl.innerHTML = `${eyeIcon()}<span>${parts.join(" · ")}</span>`;
        footerEl.hidden = false;
      }

      if (hubStatsEl && totalCount && !document.getElementById("hub-stat-visits")) {
        const stat = document.createElement("span");
        stat.id = "hub-stat-visits";
        stat.innerHTML = `<strong>${escapeHtml(totalCount)}</strong> Total Views`;
        hubStatsEl.appendChild(stat);
      }
    });
  }

  function initSearchModal(catalog) {
    const backdrop = document.createElement("div");
    backdrop.className = "search-modal-backdrop";
    backdrop.id = "search-modal-backdrop";
    backdrop.innerHTML = `
      <div class="search-modal" role="dialog" aria-modal="true" aria-label="Quick search">
        <div class="search-modal-input-wrap">
          ${searchIcon()}
          <input type="text" class="search-modal-input" id="global-search-input" placeholder="Search ${catalog.projects.length} repositories, guides, languages, or ecosystem apps..." autocomplete="off" />
          <span class="kbd">ESC</span>
        </div>
        <div class="search-modal-results" id="global-search-results"></div>
        <div class="search-modal-footer">
          <span>↑↓ Navigate · Enter Open</span>
          <span>sinhsac.github.io</span>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const input = document.getElementById("global-search-input");
    const resultsEl = document.getElementById("global-search-results");
    let selectedIndex = 0;
    let currentItems = [];

    const searchable = [
      ...catalog.projects.map((p) => ({
        title: p.title,
        subtitle: p.repo + " · " + p.tagline,
        badge: p.hasDedicatedDocs ? "Dedicated Guide" : p.language,
        url: catalog.getGuideUrl(p),
        external: false,
        haystack: [p.title, p.repo, p.tagline, p.description, p.language, ...(p.tags || [])].join(" ").toLowerCase()
      })),
      ...catalog.ecosystem.apps.map((a) => ({
        title: a.name,
        subtitle: a.description,
        badge: a.badge,
        url: a.url,
        external: true,
        haystack: [a.name, a.description, a.badge, "ecosystem"].join(" ").toLowerCase()
      })),
      ...catalog.ecosystem.packages.map((pkg) => ({
        title: pkg.name,
        subtitle: pkg.description,
        badge: pkg.badge,
        url: pkg.url,
        external: true,
        haystack: [pkg.name, pkg.description, pkg.badge, "package"].join(" ").toLowerCase()
      }))
    ];

    function renderResults(query) {
      const q = (query || "").trim().toLowerCase();
      currentItems = q
        ? searchable.filter((item) => q.split(/\s+/).every((part) => item.haystack.includes(part))).slice(0, 12)
        : searchable.slice(0, 8);
      selectedIndex = 0;

      if (!currentItems.length) {
        resultsEl.innerHTML = `<div class="empty-state">No matching projects found for "<strong>${escapeHtml(query)}</strong>".</div>`;
        return;
      }

      resultsEl.innerHTML = currentItems
        .map(
          (item, idx) => `
          <a class="search-result-item${idx === 0 ? " selected" : ""}" href="${escapeHtml(item.url)}"${item.external ? ' target="_blank" rel="noopener"' : ""} data-idx="${idx}">
            <div>
              <div class="search-result-title">${escapeHtml(item.title)}</div>
              <div class="search-result-sub">${escapeHtml(item.subtitle)}</div>
            </div>
            <span class="doc-badge${item.badge === "Dedicated Guide" ? "" : " subtle"}">${escapeHtml(item.badge)}</span>
          </a>`
        )
        .join("");
    }

    function updateSelection() {
      const nodes = resultsEl.querySelectorAll(".search-result-item");
      nodes.forEach((n, idx) => {
        n.classList.toggle("selected", idx === selectedIndex);
        if (idx === selectedIndex) n.scrollIntoView({ block: "nearest" });
      });
    }

    function openModal() {
      backdrop.classList.add("open");
      input.value = "";
      renderResults("");
      setTimeout(() => input.focus(), 10);
    }

    function closeModal() {
      backdrop.classList.remove("open");
    }

    const trigger = document.getElementById("open-search-btn");
    if (trigger) trigger.addEventListener("click", openModal);

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });

    input.addEventListener("input", () => renderResults(input.value));

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentItems.length) {
          selectedIndex = (selectedIndex + 1) % currentItems.length;
          updateSelection();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentItems.length) {
          selectedIndex = (selectedIndex - 1 + currentItems.length) % currentItems.length;
          updateSelection();
        }
      } else if (e.key === "Enter" && currentItems[selectedIndex]) {
        e.preventDefault();
        const item = currentItems[selectedIndex];
        if (item.external) {
          window.open(item.url, "_blank", "noopener");
        } else {
          window.location.href = item.url;
        }
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.classList.contains("open")) closeModal();
        else openModal();
      } else if (e.key === "Escape" && backdrop.classList.contains("open")) {
        closeModal();
      } else if (
        e.key === "/" &&
        !backdrop.classList.contains("open") &&
        !/INPUT|TEXTAREA|SELECT/.test((document.activeElement && document.activeElement.tagName) || "")
      ) {
        e.preventDefault();
        openModal();
      }
    });
  }

  function slugify(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-") || "section";
  }

  function enhanceArticle(container) {
    if (!container) return;

    // 1. Wrap tables for mobile horizontal scrolling
    container.querySelectorAll("table").forEach((tbl) => {
      if (tbl.parentElement && tbl.parentElement.classList.contains("table-wrap")) return;
      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    });

    // 2. Add Copy buttons to code blocks
    container.querySelectorAll("pre").forEach((pre) => {
      if (pre.querySelector(".copy-code-btn")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-code-btn";
      btn.textContent = "Copy";
      btn.addEventListener("click", async () => {
        const code = pre.querySelector("code");
        const text = code ? code.innerText : pre.innerText;
        try {
          await navigator.clipboard.writeText(text);
          btn.textContent = "Copied!";
          btn.classList.add("copied");
          setTimeout(() => {
            btn.textContent = "Copy";
            btn.classList.remove("copied");
          }, 1600);
        } catch (_) {
          btn.textContent = "Copy failed";
          setTimeout(() => (btn.textContent = "Copy"), 1500);
        }
      });
      pre.appendChild(btn);
    });

    // 3. Assign heading IDs, anchor links, and build right-hand TOC
    const usedIds = new Set();
    const headings = Array.from(container.querySelectorAll("h2, h3"));
    headings.forEach((h) => {
      let id = h.id || slugify(h.textContent);
      let suffix = 2;
      while (usedIds.has(id)) {
        id = slugify(h.textContent) + "-" + suffix++;
      }
      usedIds.add(id);
      h.id = id;

      if (!h.querySelector(".heading-anchor")) {
        const anchor = document.createElement("a");
        anchor.className = "heading-anchor";
        anchor.href = "#" + id;
        anchor.setAttribute("aria-label", "Link to section " + h.textContent);
        anchor.textContent = "#";
        h.appendChild(anchor);
      }
    });

    const tocHost = document.getElementById("docs-toc");
    if (tocHost) {
      if (!headings.length) {
        tocHost.innerHTML = "";
        return;
      }
      const items = headings
        .map((h) => {
          const level = h.tagName === "H3" ? " level-3" : "";
          const label = h.textContent.replace(/#$/, "").trim();
          return `<li><a class="toc-link${level}" href="#${escapeHtml(h.id)}" data-toc-id="${escapeHtml(h.id)}">${escapeHtml(label)}</a></li>`;
        })
        .join("");

      tocHost.className = "docs-toc";
      tocHost.innerHTML = `
        <div class="toc-title">On this page</div>
        <ul class="toc-list">${items}</ul>
      `;

      // Active scroll spy
      const tocLinks = tocHost.querySelectorAll(".toc-link");
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const id = entry.target.id;
                tocLinks.forEach((link) => {
                  link.classList.toggle("active", link.getAttribute("data-toc-id") === id);
                });
              }
            });
          },
          { rootMargin: "-80px 0px -70% 0px", threshold: 0.1 }
        );
        headings.forEach((h) => observer.observe(h));
      }
    }
  }

  function renderDocFooterNav(catalog, currentRepo) {
    const host = document.getElementById("doc-footer-nav");
    if (!host || !currentRepo) return;
    const flagship = catalog.projects.filter((p) => p.hasDedicatedDocs);
    const idx = flagship.findIndex((p) => p.repo.toLowerCase() === currentRepo.toLowerCase());
    const prev = idx > 0 ? flagship[idx - 1] : null;
    const next = idx >= 0 && idx < flagship.length - 1 ? flagship[idx + 1] : null;

    host.className = "doc-footer-nav";
    host.innerHTML = `
      <div>
        ${
          prev
            ? `<a class="btn btn-sm" href="${escapeHtml(catalog.getGuideUrl(prev))}">← ${escapeHtml(prev.title)}</a>`
            : `<a class="btn btn-sm" href="${escapeHtml(catalog.getHubHomeUrl())}">← Back to All Projects</a>`
        }
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a class="btn btn-sm" href="${escapeHtml(catalog.getRepoUrl(currentRepo))}" target="_blank" rel="noopener">View on GitHub ↗</a>
        ${next ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(catalog.getGuideUrl(next))}">${escapeHtml(next.title)} →</a>` : ""}
      </div>
    `;
  }

  function boot() {
    const catalog = window.SINHSAC_CATALOG;
    if (!catalog) return;

    const currentRepo = document.body.getAttribute("data-current-repo") || "";
    const pageType = document.body.getAttribute("data-page") || "";

    renderHeader(catalog, currentRepo);
    renderSidebar(catalog, currentRepo);
    renderFooter(catalog);
    initSearchModal(catalog);
    setTimeout(loadVisitorCounts, 600);

    if (pageType === "guide") {
      enhanceArticle(document.getElementById("doc-content"));
      renderDocFooterNav(catalog, currentRepo);
    }
  }

  window.SinhsacShell = {
    enhanceArticle,
    renderDocFooterNav,
    escapeHtml,
    applyTheme
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
