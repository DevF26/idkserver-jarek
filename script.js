(() => {
  const cfg = window.PORTFOLIO_CONFIG || {};
  const USERNAME = cfg.githubUsername || "jarekporombka";
  const CACHE_KEY = `portfolio_m3e_gh_v2_${USERNAME.toLowerCase()}`;
  const CACHE_TTL_MS = (cfg.githubCacheMinutes ?? 30) * 60 * 1000;
  const THEME_KEY = "idkserver_theme";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const LANG_COLORS = {
    GDScript: "#355570",
    JavaScript: "#d4b429",
    TypeScript: "#3178c6",
    Python: "#3572A5",
    "C#": "#178600",
    "C++": "#f34b7d",
    C: "#555555",
    Rust: "#ce7e4c",
    Go: "#00ADD8",
    Java: "#b07219",
    Kotlin: "#8957e5",
    Swift: "#F05138",
    HTML: "#e34c26",
    CSS: "#663399",
    Shell: "#489a38",
    Lua: "#2c2d72",
    Dart: "#00B4AB",
  };

  let allVisibleRepos = [];
  let activeLanguageFilter = "All";

  function applyStaticConfig() {
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && typeof value === "string") el.textContent = value;
    };

    if (cfg.name) document.title = `${cfg.name} — jarek.idkserver.de`;
    setText("heroEyebrow", cfg.eyebrow);
    setText("heroHeadlinePrefix", cfg.headlinePrefix);
    setText("heroHeadlineJoin", cfg.headlineJoin);
    setText("heroHeadlineHighlight", cfg.headlineHighlight);
    setText("heroIntro", cfg.intro);
    setText("portraitInitials", cfg.initials || "JP");

    const domains = cfg.domains || {};
    document.querySelectorAll("[data-domain]").forEach((el) => {
      const key = el.getAttribute("data-domain");
      if (key && key !== "jarek" && domains[key]) {
        el.setAttribute("href", domains[key]);
      }
    });

    const profileUrl = `https://github.com/${encodeURIComponent(USERNAME)}`;
    const setHref = (id) => {
      const el = document.getElementById(id);
      if (el) el.href = profileUrl;
    };
    setHref("heroGithubBtn");
    setHref("githubProfileBtn");
    setHref("footerGithubLink");
    setText("heroGithubLabel", `GitHub @${USERNAME}`);
    setText("githubHandle", `@${USERNAME}`);
    setText("githubProfileUrlText", `github.com/${USERNAME}`);
    setText("footerGithubLink", `@${USERNAME}`);

    // Optional profile photo (loaded only when explicitly configured — zero 404 noise)
    if (cfg.photoUrl) {
      const img = document.getElementById("profileImage");
      const initials = document.getElementById("portraitInitials");
      if (img && initials) {
        img.src = cfg.photoUrl;
        img.alt = cfg.name || "Profile photo";
        img.addEventListener("load", () => {
          img.hidden = false;
          initials.hidden = true;
        });
      }
    }

    // Optional extra social links
    const socialRow = document.getElementById("socialLinksRow");
    if (socialRow && Array.isArray(cfg.socialLinks) && cfg.socialLinks.length > 0) {
      socialRow.innerHTML = "";
      cfg.socialLinks.forEach((item) => {
        if (!item?.label || !item?.href) return;
        const a = document.createElement("a");
        a.className = "m3-btn m3-btn-outlined btn-compact";
        a.href = item.href;
        if (/^https?:\/\//i.test(item.href)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.textContent = `${item.label} ↗`;
        socialRow.appendChild(a);
      });
      socialRow.hidden = socialRow.children.length === 0;
    }
  }

  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function writeCache(payload) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
    } catch {}
  }

  function setSyncBadge(state, text) {
    const chip = document.getElementById("syncStatus");
    const label = document.getElementById("syncStatusText");
    if (!chip || !label) return;
    chip.classList.remove("is-live", "is-cached", "is-fallback");
    if (state) chip.classList.add(`is-${state}`);
    label.textContent = text;
  }

  async function fetchGitHubData({ forceRefresh = false } = {}) {
    const refreshBtn = document.getElementById("refreshReposBtn");
    if (refreshBtn) refreshBtn.classList.add("is-spinning");

    const cached = readCache();
    const isFresh = cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS;

    if (!forceRefresh && isFresh) {
      setSyncBadge("cached", `Cached · ${formatRelativeTime(cached.fetchedAt)}`);
      renderFromData(cached.profile, cached.repos);
      if (refreshBtn) refreshBtn.classList.remove("is-spinning");
      return;
    }

    setSyncBadge("", "Syncing…");

    try {
      const headers = { Accept: "application/vnd.github+json" };
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(USERNAME)}`, { headers }),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(USERNAME)}/repos?per_page=100&sort=pushed`,
          { headers }
        ),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(`GitHub API error (${!reposRes.ok ? reposRes.status : userRes.status})`);
      }

      const [profile, repos] = await Promise.all([userRes.json(), reposRes.json()]);
      writeCache({ fetchedAt: Date.now(), profile, repos });
      setSyncBadge("live", `Live · @${USERNAME}`);
      renderFromData(profile, repos);
    } catch {
      if (cached) {
        setSyncBadge("cached", `Offline cache · @${USERNAME}`);
        renderFromData(cached.profile, cached.repos);
      } else if (Array.isArray(cfg.fallbackRepos)) {
        setSyncBadge("fallback", "Snapshot shown");
        renderFromData(cfg.fallbackProfile || { login: USERNAME }, cfg.fallbackRepos);
      } else {
        setSyncBadge("fallback", "Unavailable");
        renderEmpty("Could not load repositories from GitHub right now.");
      }
    } finally {
      if (refreshBtn) refreshBtn.classList.remove("is-spinning");
    }
  }

  function filterAndSortRepos(rawRepos) {
    const excluded = new Set((cfg.excludedRepos || []).map((n) => n.toLowerCase()));
    const featuredOrder = (cfg.featuredRepos || []).map((n) => n.toLowerCase());

    const list = (Array.isArray(rawRepos) ? rawRepos : []).filter((repo) => {
      if (!repo || !repo.name) return false;
      if (excluded.has(repo.name.toLowerCase())) return false;
      if (cfg.hideForks && repo.fork) return false;
      return true;
    });

    list.sort((a, b) => {
      const aPin = featuredOrder.indexOf(a.name.toLowerCase());
      const bPin = featuredOrder.indexOf(b.name.toLowerCase());
      if (aPin !== -1 || bPin !== -1) {
        if (aPin === -1) return 1;
        if (bPin === -1) return -1;
        return aPin - bPin;
      }
      if (a.archived !== b.archived) return a.archived ? 1 : -1;
      if ((b.stargazers_count || 0) !== (a.stargazers_count || 0)) {
        return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      }
      return new Date(b.pushed_at || b.updated_at || 0) - new Date(a.pushed_at || a.updated_at || 0);
    });

    return list;
  }

  function renderFromData(profile, rawRepos) {
    allVisibleRepos = filterAndSortRepos(rawRepos);

    if (cfg.useGitHubBioIfAvailable && profile?.bio) {
      const introEl = document.getElementById("heroIntro");
      if (introEl) introEl.textContent = profile.bio;
    }

    updateSummary(profile, allVisibleRepos);
    renderLanguageFilters(allVisibleRepos);
    renderRepositories();
  }

  function updateSummary(profile, repos) {
    const repoCount = profile?.public_repos ?? repos.length;
    const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

    const langCounts = {};
    repos.forEach((r) => {
      if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    });
    const topLang = Object.entries(langCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "Open Source";

    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };

    // Properly pluralized metrics (fixes "1 Public Repos")
    set("metricRepos", repoCount);
    set("metricReposLbl", repoCount === 1 ? "Public Repo" : "Public Repos");
    set("metricStars", totalStars);
    set("metricStarsLbl", totalStars === 1 ? "Total Star" : "Total Stars");
    set("metricStack", topLang);

    // Hero mini-bento live sync
    set("heroReposCount", repoCount);
    set("heroReposKicker", repoCount === 1 ? "PUBLIC REPO" : "PUBLIC REPOS");
    set("heroPrimaryStack", topLang);

    if (repos[0]?.name) {
      set("heroSpotlightName", repos[0].name);
    }
  }

  function renderLanguageFilters(repos) {
    const bar = document.getElementById("filterBar");
    if (!bar) return;

    const languages = Array.from(new Set(repos.map((r) => r.language).filter(Boolean)));
    if (repos.length < 3 || languages.length < 2) {
      bar.hidden = true;
      bar.innerHTML = "";
      activeLanguageFilter = "All";
      return;
    }

    if (activeLanguageFilter !== "All" && !languages.includes(activeLanguageFilter)) {
      activeLanguageFilter = "All";
    }

    bar.innerHTML = "";
    ["All", ...languages].forEach((lang) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-chip${activeLanguageFilter === lang ? " is-active" : ""}`;
      if (lang !== "All") {
        const dot = document.createElement("span");
        dot.className = "lang-dot";
        dot.style.backgroundColor = LANG_COLORS[lang] || "#0E7253";
        btn.appendChild(dot);
      }
      btn.appendChild(document.createTextNode(lang));
      btn.addEventListener("click", () => {
        activeLanguageFilter = lang;
        renderLanguageFilters(repos);
        renderRepositories();
      });
      bar.appendChild(btn);
    });

    bar.hidden = false;
  }

  function renderRepositories() {
    const grid = document.getElementById("projectGrid");
    const archiveSection = document.getElementById("archive");
    const archiveList = document.getElementById("archiveList");
    const navArchiveLink = document.getElementById("navArchiveLink");
    const githubSectionNumber = document.getElementById("githubSectionNumber");
    if (!grid) return;

    const filtered =
      activeLanguageFilter === "All"
        ? allVisibleRepos
        : allVisibleRepos.filter((r) => r.language === activeLanguageFilter);

    if (filtered.length === 0) {
      renderEmpty("No public repositories match this filter yet.");
      if (archiveSection) archiveSection.hidden = true;
      if (navArchiveLink) navArchiveLink.hidden = true;
      if (githubSectionNumber) githubSectionNumber.textContent = "02 · CODE";
      return;
    }

    const maxFeatured = cfg.maxFeaturedRepos ?? 4;
    const featured = [];
    const overflow = [];

    filtered.forEach((repo) => {
      const isArchivedOverflow = cfg.hideArchivedInFeatured && repo.archived && filtered.length > 1;
      if (!isArchivedOverflow && featured.length < maxFeatured) {
        featured.push(repo);
      } else {
        overflow.push(repo);
      }
    });

    grid.classList.remove("is-single", "is-multi");
    grid.classList.add(featured.length === 1 ? "is-single" : "is-multi");

    grid.innerHTML = "";
    featured.forEach((repo, i) => {
      grid.appendChild(buildProjectCard(repo, i, featured.length === 1));
    });

    if (archiveSection && archiveList) {
      if (overflow.length > 0) {
        archiveList.innerHTML = "";
        overflow.forEach((repo) => archiveList.appendChild(buildArchiveItem(repo)));
        archiveSection.hidden = false;
        if (navArchiveLink) navArchiveLink.hidden = false;
        if (githubSectionNumber) githubSectionNumber.textContent = "03 · CODE";
      } else {
        archiveSection.hidden = true;
        if (navArchiveLink) navArchiveLink.hidden = true;
        if (githubSectionNumber) githubSectionNumber.textContent = "02 · CODE";
      }
    }

    observeReveals();
  }

  function inferCategory(repo, override) {
    if (override?.category) return override.category;
    const text = `${repo.name} ${repo.description || ""} ${(repo.topics || []).join(" ")}`.toLowerCase();
    if (repo.language === "GDScript" || /\b(game|godot|unity|dice|rpg|2d|3d)\b/.test(text)) {
      return "GAME DEV";
    }
    if (/\b(android|ios|mobile|flutter)\b/.test(text)) return "MOBILE APP";
    if (/\b(web|website|portfolio|html|react|astro|next)\b/.test(text)) return "WEB PROJECT";
    return repo.language ? `${repo.language.toUpperCase()} · OPEN SOURCE` : "OPEN SOURCE";
  }

  function buildCoverSvg(repo) {
    const lower = `${repo.name} ${repo.description || ""}`.toLowerCase();
    if (lower.includes("hogdrop") || lower.includes("dice") || lower.includes("pig")) {
      return `
        <svg viewBox="0 0 520 340" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="hogBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0E7253" />
              <stop offset="100%" stop-color="#11463A" />
            </linearGradient>
          </defs>
          <rect width="520" height="340" fill="url(#hogBg)" />
          <circle cx="430" cy="64" r="96" fill="#B8F2D8" opacity="0.14" />
          <circle cx="76" cy="285" r="110" fill="#FFDF9E" opacity="0.15" />
          <!-- Wooden Tabletop Dots -->
          <g fill="#FFFFFF" opacity="0.18">
            <circle cx="52" cy="54" r="4" /><circle cx="88" cy="54" r="4" /><circle cx="124" cy="54" r="4" />
            <circle cx="52" cy="90" r="4" /><circle cx="88" cy="90" r="4" />
          </g>
          <!-- Tactile Dice 1 -->
          <g transform="translate(182 178) rotate(-13)">
            <rect x="-58" y="-58" width="116" height="116" rx="26" fill="#FFF3DC" stroke="#0C2D23" stroke-width="7" />
            <circle cx="-26" cy="-26" r="9" fill="#C65532" />
            <circle cx="26" cy="-26" r="9" fill="#C65532" />
            <circle cx="0" cy="0" r="9" fill="#C65532" />
            <circle cx="-26" cy="26" r="9" fill="#C65532" />
            <circle cx="26" cy="26" r="9" fill="#C65532" />
          </g>
          <!-- Playful Pig Die Mascot -->
          <g transform="translate(338 164) rotate(10)">
            <rect x="-56" y="-56" width="112" height="112" rx="30" fill="#FFB8A1" stroke="#0C2D23" stroke-width="7" />
            <circle cx="-32" cy="-42" r="17" fill="#E87D5E" stroke="#0C2D23" stroke-width="6" />
            <circle cx="32" cy="-42" r="17" fill="#E87D5E" stroke="#0C2D23" stroke-width="6" />
            <circle cx="-19" cy="-10" r="6" fill="#0C2D23" />
            <circle cx="19" cy="-10" r="6" fill="#0C2D23" />
            <ellipse cx="0" cy="18" rx="27" ry="18" fill="#F28E70" stroke="#0C2D23" stroke-width="5.5" />
            <circle cx="-10" cy="18" r="5" fill="#0C2D23" />
            <circle cx="10" cy="18" r="5" fill="#0C2D23" />
          </g>
          <!-- Floating Score Pill -->
          <rect x="200" y="266" width="120" height="36" rx="18" fill="#FFDF9E" />
          <text x="260" y="290" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600" fill="#271900">GODOT · 2D</text>
        </svg>`;
    }

    return `
      <svg viewBox="0 0 520 300" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="genBg_${escapeAttr(repo.name)}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0E7253" />
            <stop offset="100%" stop-color="#7D5700" />
          </linearGradient>
        </defs>
        <rect width="520" height="300" fill="url(#genBg_${escapeAttr(repo.name)})" />
        <rect x="44" y="48" width="220" height="86" rx="28" fill="#B8F2D8" />
        <rect x="282" y="48" width="194" height="86" rx="43" fill="#FFDF9E" />
        <rect x="44" y="156" width="310" height="86" rx="43" fill="#FFDBD0" />
        <circle cx="424" cy="199" r="44" fill="#FFFFFF" opacity="0.22" />
        <text x="74" y="100" font-family="JetBrains Mono, monospace" font-size="22" font-weight="600" fill="#002116">${escapeHtml(
          repo.language || "Open Source"
        )}</text>
        <text x="78" y="207" font-family="JetBrains Mono, monospace" font-size="20" font-weight="600" fill="#3B0D00">&lt;${escapeHtml(
          repo.name.slice(0, 18)
        )}/&gt;</text>
      </svg>`;
  }

  function buildProjectCard(repo, index, isSpotlight) {
    const override = (cfg.repoOverrides && cfg.repoOverrides[repo.name]) || {};
    const category = inferCategory(repo, override);
    const num = String(index + 1).padStart(2, "0");
    const langColor = LANG_COLORS[repo.language] || "#0E7253";

    const article = document.createElement("article");
    article.className = `project-card reveal${isSpotlight ? " is-spotlight" : ""}`;
    article.style.setProperty("--delay", `${(index % 4) * 80}ms`);

    // Media / Artwork column
    const media = document.createElement("div");
    media.className = "project-media";
    if (override.coverImage) {
      const img = document.createElement("img");
      img.src = override.coverImage;
      img.alt = `${repo.name} preview`;
      media.appendChild(img);
    } else {
      media.innerHTML = buildCoverSvg(repo);
    }

    const badge = document.createElement("span");
    badge.className = "media-badge";
    badge.textContent = isSpotlight ? `${num} · SPOTLIGHT` : `${num}`;
    media.appendChild(badge);

    // Content column
    const content = document.createElement("div");
    content.className = "project-content";

    const head = document.createElement("div");
    head.className = "project-head";

    const kickerRow = document.createElement("div");
    kickerRow.className = "project-kicker-row";

    const catTag = document.createElement("span");
    catTag.className = "m3-tag";
    catTag.textContent = category;
    kickerRow.appendChild(catTag);

    if (repo.pushed_at || repo.updated_at) {
      const upd = document.createElement("span");
      upd.className = "updated-label";
      upd.textContent = `Updated ${formatRelativeTime(repo.pushed_at || repo.updated_at)}`;
      kickerRow.appendChild(upd);
    }

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = repo.name;

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent =
      override.description || repo.description || "Open-source repository hosted on GitHub.";

    // Clean, non-redundant metadata chips (each piece of info shown ONCE)
    const chips = document.createElement("div");
    chips.className = "project-meta-chips";

    if (repo.language) {
      const langChip = document.createElement("span");
      langChip.className = "m3-chip";
      const dot = document.createElement("span");
      dot.className = "lang-dot";
      dot.style.backgroundColor = langColor;
      langChip.append(dot, document.createTextNode(repo.language));
      chips.appendChild(langChip);
    }

    const extraTags = Array.isArray(override.tags)
      ? override.tags
      : Array.isArray(repo.topics)
      ? repo.topics.slice(0, 3)
      : [];
    extraTags.forEach((t) => {
      if (t.toLowerCase() === (repo.language || "").toLowerCase()) return;
      const chip = document.createElement("span");
      chip.className = "m3-chip";
      chip.textContent = t;
      chips.appendChild(chip);
    });

    if (repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION") {
      const licChip = document.createElement("span");
      licChip.className = "m3-chip";
      licChip.textContent = repo.license.spdx_id;
      chips.appendChild(licChip);
    }

    if ((repo.stargazers_count || 0) > 0) {
      const starChip = document.createElement("span");
      starChip.className = "m3-chip";
      starChip.textContent = `★ ${repo.stargazers_count}`;
      chips.appendChild(starChip);
    }

    head.append(kickerRow, title, desc, chips);

    // Actions row
    const foot = document.createElement("div");
    foot.className = "project-foot";

    const ghBtn = document.createElement("a");
    ghBtn.className = "m3-btn m3-btn-filled btn-compact";
    ghBtn.href = repo.html_url;
    ghBtn.target = "_blank";
    ghBtn.rel = "noopener noreferrer";
    ghBtn.innerHTML = `<span>View on GitHub</span><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>`;
    foot.appendChild(ghBtn);

    if (repo.homepage && /^https?:\/\//i.test(repo.homepage.trim())) {
      const demoBtn = document.createElement("a");
      demoBtn.className = "m3-btn m3-btn-tonal btn-compact";
      demoBtn.href = repo.homepage.trim();
      demoBtn.target = "_blank";
      demoBtn.rel = "noopener noreferrer";
      demoBtn.innerHTML = `<span>Live Demo ↗</span>`;
      foot.appendChild(demoBtn);
    }

    content.append(head, foot);
    article.append(media, content);
    return article;
  }

  function buildArchiveItem(repo) {
    const a = document.createElement("a");
    a.className = "archive-item reveal";
    a.href = repo.html_url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const head = document.createElement("div");
    head.className = "archive-item-head";

    const name = document.createElement("span");
    name.className = "archive-item-name";
    name.textContent = repo.name;

    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    head.append(name, arrow);

    const desc = document.createElement("p");
    desc.className = "archive-item-desc";
    desc.textContent = repo.description || "Public repository on GitHub.";

    const parts = [];
    if (repo.language) parts.push(repo.language);
    if ((repo.stargazers_count || 0) > 0) parts.push(`★ ${repo.stargazers_count}`);
    if (repo.archived) parts.push("Archived");

    const meta = document.createElement("span");
    meta.className = "archive-item-meta";
    meta.textContent = parts.join(" · ") || "GitHub";

    a.append(head, desc, meta);
    return a;
  }

  function renderEmpty(message) {
    const grid = document.getElementById("projectGrid");
    if (!grid) return;
    grid.classList.remove("is-single", "is-multi");
    grid.classList.add("is-single");
    grid.innerHTML = "";
    const box = document.createElement("div");
    box.className = "empty-state";
    box.textContent = message;
    grid.appendChild(box);
  }

  function initQrModal() {
    const dialog = document.getElementById("qrDialog");
    const openBtn = document.getElementById("openQrBtn");
    const closeBtn = document.getElementById("qrDialogClose");
    const titleEl = document.getElementById("qrDialogTitle");
    const imgEl = document.getElementById("qrDialogImg");
    const linkEl = document.getElementById("qrDialogLink");
    if (!dialog || !openBtn) return;

    const profileUrl = `https://github.com/${encodeURIComponent(USERNAME)}`;
    openBtn.addEventListener("click", () => {
      if (titleEl) titleEl.textContent = `@${USERNAME}`;
      if (linkEl) linkEl.href = profileUrl;
      if (imgEl) {
        imgEl.src = `https://quickchart.io/qr?text=${encodeURIComponent(
          profileUrl
        )}&size=260&margin=1&dark=151E19&light=F5FBF6`;
        imgEl.alt = `QR code for @${USERNAME}`;
      }
      dialog.showModal();
    });

    if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  function initTheme() {
    const root = document.documentElement;
    const meta = document.getElementById("metaThemeColor");
    const btn = document.getElementById("themeToggleBtn");

    function updateMeta(theme) {
      if (meta) meta.setAttribute("content", theme === "dark" ? "#0F1612" : "#F5FBF6");
      if (btn) btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }

    let current = root.getAttribute("data-theme") || cfg.defaultTheme || "light";
    updateMeta(current);

    if (btn) {
      btn.addEventListener("click", () => {
        current = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", current);
        updateMeta(current);
        try {
          localStorage.setItem(THEME_KEY, current);
        } catch {}
      });
    }
  }

  let revealObserver = null;
  function observeReveals() {
    const targets = document.querySelectorAll(".reveal:not(.is-visible)");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
    }

    targets.forEach((el) => revealObserver.observe(el));
  }

  function initMobileDockScrollSpy() {
    const dockLinks = Array.from(document.querySelectorAll(".mobile-dock .dock-item"));
    if (dockLinks.length === 0) return;

    const sections = dockLinks
      .map((a) => {
        const id = a.getAttribute("href")?.slice(1);
        return { link: a, el: id ? document.getElementById(id) : null };
      })
      .filter((s) => s.el);

    function updateActive() {
      const y = window.scrollY + 180;
      let active = sections[0];
      for (const s of sections) {
        if (s.el.offsetTop <= y) active = s;
      }
      dockLinks.forEach((l) => l.classList.toggle("is-active", l === active.link));
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
  }

  function formatRelativeTime(input) {
    if (!input) return "recently";
    const date = typeof input === "number" ? new Date(input) : new Date(input);
    const diffMs = Date.now() - date.getTime();
    if (!Number.isFinite(diffMs) || diffMs < 0) return "just now";

    const minutes = Math.floor(diffMs / 60000);
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);
    if (days === 1) return "yesterday";
    if (days < 30) return `${days}d ago`;

    const months = Math.floor(days / 30);
    if (months < 12) return `${months}mo ago`;

    return `${Math.floor(months / 12)}y ago`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return String(str).replace(/[^a-zA-Z0-9_-]/g, "_");
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyStaticConfig();
    initTheme();
    initQrModal();
    observeReveals();
    initMobileDockScrollSpy();

    const refreshBtn = document.getElementById("refreshReposBtn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => fetchGitHubData({ forceRefresh: true }));
    }

    fetchGitHubData();
  });
})();
