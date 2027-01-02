(() => {
  const cfg = window.PORTFOLIO_CONFIG || {};
  const USERNAME = cfg.githubUsername || "jarekporombka";
  const CACHE_KEY = `portfolio_m3e_gh_v3_${USERNAME.toLowerCase()}`;
  const CACHE_TTL_MS = (cfg.githubCacheMinutes ?? 30) * 60 * 1000;
  const THEME_KEY = "idkserver_theme";
  const LANG_KEY = "idkserver_lang";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const I18N = {
    en: {
      pageTitle: "Jarek Porombka — HogWorks Companion & Support",
      metaDesc:
        "Support Jarek Porombka and HogWorks Game Lab (hogworks.de) — PayPal QR code, Ko-fi, and open-source Android games: HogDrop, Snapo, and RetroLCD.",
      skipToContent: "Skip to content",
      langGroupLabel: "Language",
      navSupport: "Support",
      navGames: "Games",
      heroEyebrow: "JAREK POROMBKA · HOGWORKS GAME LAB",
      newSiteBanner: "New official site: hogworks.de ↗",
      heroHeadline:
        'Retro Reimagined.<br />Classic Board Games.<br /><span class="m3-highlight">Original Ideas.</span>',
      heroIntro:
        "Jarek's games now live at his own independent lab <strong>hogworks.de</strong>. This page on <strong>idkserver.de</strong> showcases his releases and lets you support his work directly via <strong>PayPal QR</strong> or <strong>Ko-fi</strong>.",
      visitHogworks: "Visit hogworks.de",
      heroKofiBtn: "Support on Ko-fi ↗",
      heroPaypalBtn: "PayPal QR Code",
      founderRole: "ENGINEER & INDIE GAME MAKER",
      pillOpenSource: "Open-Source",
      pillNoAds: "No Ads",
      pillNoIap: "Zero Microtransactions",
      miniGamesKicker: "RELEASED GAMES",
      miniSiteKicker: "OFFICIAL SITE",
      miniSiteSub: "Game Lab • Est. 1986",
      supportTag: "01 · SUPPORT JAREK",
      supportHeading: "Support Jarek's Work",
      supportLead:
        "Free to play, open-source, no ads, and zero microtransactions — fuel the lab with a coffee.",
      coinCaption: "100% FREE · NO BS",
      aboutLead: "Engineer by blood, nature, and conviction.",
      aboutBody:
        "I build games the honest way — no nonsense, no shady tricks, no ads, and zero microtransactions. Just clean mechanics, respect for the player, and open code. Everything here is free to play and explore.",
      aboutPrompt:
        "If my free projects bring you joy and you'd like to buy me a coffee to keep the lab running, you can support my work here:",
      kofiBtn: "Buy me a coffee on Ko-fi ↗",
      paypalBtn: "Support via PayPal.me ↗",
      qrKicker: "PAYPAL.ME QR CODE",
      qrCardTitle: "Scan to support Jarek",
      enlargeQrBtn: "Enlarge QR",
      copyPaypalLink: "Copy link",
      copied: "Copied!",
      openPaypal: "Open PayPal.me ↗",
      gamesTag: "02 · HOGWORKS GAMES",
      gamesHeading: "Games for Android",
      gamesLead:
        "Click any screenshot to enlarge, grab the APK directly, or inspect the source code on GitHub.",
      hogdropCat: "BOARD GAME · OPEN-SOURCE",
      hogdropDesc:
        "Digital tribute to the classic dice-and-pigs tabletop board game. Roll the die, place your pigs, and push your luck against bots or friends over local WLAN.",
      snapoCat: "BLOCK PUZZLE · MULTI-SKIN",
      snapoDesc:
        "Tactile multi-skin block puzzle game built around satisfying grid-fitting mechanics, handcrafted visual themes, and pure logical flow.",
      retrolcdCat: "HANDHELD TRIBUTE · MULTI-GAME",
      retrolcdDesc:
        "1990s handheld multi-game tribute with authentic segmented LCD aesthetics, tactile physical button layouts, and custom console skins.",
      downloadApk: "Download APK (Android)",
      enlargeHogdrop: "Enlarge HogDrop screenshot",
      enlargeSnapo: "Enlarge Snapo screenshot",
      enlargeRetrolcd: "Enlarge RetroLCD screenshot",
      workshopTag: "OTHER WORKS",
      workshopTitle: "The Workshop",
      workshopDesc:
        "Beyond games, the lab occasionally tinkers with physical prototypes, mechanical contraptions, and custom tools.",
      workshopCta: "Open on hogworks.de ↗",
      githubTag: "03 · OPEN SOURCE",
      githubBlurb:
        "All public repositories, open-source games, APK releases, and future projects live here.",
      openGithub: "Open GitHub",
      copyEmail: "Copy email",
      primaryStack: "Primary Stack",
      publicRepoOne: "Public Repo",
      publicRepoMany: "Public Repos",
      totalStarOne: "Total Star",
      totalStarMany: "Total Stars",
      closeDialog: "Close dialog",
      dockHome: "Home",
      dockSupport: "Support",
      dockGames: "Games",
    },
    de: {
      pageTitle: "Jarek Porombka — HogWorks Begleitseite & Support",
      metaDesc:
        "Unterstütze Jarek Porombka und HogWorks Game Lab (hogworks.de) — PayPal-QR-Code, Ko-fi und kostenlose Android-Spiele: HogDrop, Snapo und RetroLCD.",
      skipToContent: "Zum Inhalt springen",
      langGroupLabel: "Sprache",
      navSupport: "Support",
      navGames: "Spiele",
      heroEyebrow: "JAREK POROMBKA · HOGWORKS GAME LAB",
      newSiteBanner: "Neue offizielle Seite: hogworks.de ↗",
      heroHeadline:
        'Retro neu gedacht.<br />Klassische Brettspiele.<br /><span class="m3-highlight">Eigene Ideen.</span>',
      heroIntro:
        "Jareks Spiele haben jetzt ihr eigenes Labor auf <strong>hogworks.de</strong>. Diese Seite auf <strong>idkserver.de</strong> zeigt seine Releases und macht die Unterstützung per <strong>PayPal-QR</strong> oder <strong>Ko-fi</strong> ganz einfach.",
      visitHogworks: "hogworks.de besuchen",
      heroKofiBtn: "Über Ko-fi unterstützen ↗",
      heroPaypalBtn: "PayPal-QR-Code",
      founderRole: "INGENIEUR & INDIE-SPIELEENTWICKLER",
      pillOpenSource: "Open-Source",
      pillNoAds: "Ohne Werbung",
      pillNoIap: "Keine Mikrotransaktionen",
      miniGamesKicker: "VERÖFFENTLICHT",
      miniSiteKicker: "OFFIZIELLE SEITE",
      miniSiteSub: "Game Lab • Est. 1986",
      supportTag: "01 · JAREK UNTERSTÜTZEN",
      supportHeading: "Jareks Arbeit unterstützen",
      supportLead:
        "Kostenlos, Open-Source, ohne Werbung und ohne Mikrotransaktionen — spendier dem Labor einen Kaffee.",
      coinCaption: "100% KOSTENLOS · EHRLICH",
      aboutLead: "Ingenieur aus Überzeugung, Leidenschaft und im Blut.",
      aboutBody:
        "Ich entwickle Spiele ehrlich und direkt — ohne Schnickschnack, ohne Abzocke, ohne Werbung und komplett ohne Mikrotransaktionen. Klare Mechanik, Respekt für die Spieler und offener Code. Alles hier ist kostenlos.",
      aboutPrompt:
        "Wenn dir meine kostenlosen Projekte Freude machen und du mir einen Kaffee für die Werkstatt spendieren möchtest, kannst du mich hier unterstützen:",
      kofiBtn: "Kaffee spendieren auf Ko-fi ↗",
      paypalBtn: "Unterstützen via PayPal.me ↗",
      qrKicker: "PAYPAL.ME QR-CODE",
      qrCardTitle: "Scannen & Jarek unterstützen",
      enlargeQrBtn: "QR vergrößern",
      copyPaypalLink: "Link kopieren",
      copied: "Kopiert!",
      openPaypal: "PayPal.me öffnen ↗",
      gamesTag: "02 · HOGWORKS SPIELE",
      gamesHeading: "Spiele für Android",
      gamesLead:
        "Klicke auf einen Screenshot zum Vergrößern, lade die APK direkt herunter oder sieh dir den Code auf GitHub an.",
      hogdropCat: "BRETTSPIEL · OPEN-SOURCE",
      hogdropDesc:
        "Digitale Hommage an das klassische Schweinchen-Brettspiel. Würfeln, Schweinchen setzen und das Glück herausfordern — gegen Bots oder Freunde im lokalen WLAN.",
      snapoCat: "BLOCK-PUZZLE · MULTI-SKIN",
      snapoDesc:
        "Taktiles Block-Puzzle mit mehreren Skins, sauberer Raster-Mechanik, handgefertigten Designs und purem Knobel-Flow.",
      retrolcdCat: "HANDHELD-TRIBUT · MULTI-GAME",
      retrolcdDesc:
        "Hommage an die Handheld-Konsolen der 90er mit authentischer LCD-Segmentoptik, physischem Tasten-Layout und eigenen Konsolen-Skins.",
      downloadApk: "APK herunterladen (Android)",
      enlargeHogdrop: "HogDrop-Screenshot vergrößern",
      enlargeSnapo: "Snapo-Screenshot vergrößern",
      enlargeRetrolcd: "RetroLCD-Screenshot vergrößern",
      workshopTag: "WEITERE PROJEKTE",
      workshopTitle: "Die Werkstatt",
      workshopDesc:
        "Neben Spielen tüftelt das Labor gelegentlich an physischen Prototypen, mechanischen Konstruktionen und eigenen Werkzeugen.",
      workshopCta: "Auf hogworks.de öffnen ↗",
      githubTag: "03 · OPEN SOURCE",
      githubBlurb:
        "Alle öffentlichen Repositories, Open-Source-Spiele, APK-Releases und künftigen Projekte liegen hier.",
      openGithub: "GitHub öffnen",
      copyEmail: "E-Mail kopieren",
      primaryStack: "Haupt-Stack",
      publicRepoOne: "Öffentl. Repo",
      publicRepoMany: "Öffentl. Repos",
      totalStarOne: "Stern gesamt",
      totalStarMany: "Sterne gesamt",
      closeDialog: "Dialog schließen",
      dockHome: "Start",
      dockSupport: "Support",
      dockGames: "Spiele",
    },
    pl: {
      pageTitle: "Jarek Porombka — HogWorks i wsparcie",
      metaDesc:
        "Wesprzyj Jarka Porombkę i HogWorks Game Lab (hogworks.de) — kod QR PayPal, Ko-fi oraz darmowe gry open-source na Androida: HogDrop, Snapo i RetroLCD.",
      skipToContent: "Przejdź do treści",
      langGroupLabel: "Język",
      navSupport: "Wsparcie",
      navGames: "Gry",
      heroEyebrow: "JAREK POROMBKA · HOGWORKS GAME LAB",
      newSiteBanner: "Nowa oficjalna strona: hogworks.de ↗",
      heroHeadline:
        'Retro na nowo.<br />Klasyczne planszówki.<br /><span class="m3-highlight">Własne pomysły.</span>',
      heroIntro:
        "Gry Jarka mają teraz własne laboratorium na <strong>hogworks.de</strong>. Ta strona w serwisie <strong>idkserver.de</strong> prezentuje jego projekty i pozwala wesprzeć go przez <strong>QR PayPal</strong> lub <strong>Ko-fi</strong>.",
      visitHogworks: "Odwiedź hogworks.de",
      heroKofiBtn: "Wesprzyj na Ko-fi ↗",
      heroPaypalBtn: "Kod QR PayPal",
      founderRole: "INŻYNIER & TWÓRCA GIER INDIE",
      pillOpenSource: "Open-Source",
      pillNoAds: "Bez reklam",
      pillNoIap: "Zero mikropłatności",
      miniGamesKicker: "WYDANE GRY",
      miniSiteKicker: "OFICJALNA STRONA",
      miniSiteSub: "Game Lab • Est. 1986",
      supportTag: "01 · WESPRZYJ JARKA",
      supportHeading: "Wesprzyj pracę Jarka",
      supportLead:
        "Darmowe, open-source, bez reklam i bez mikropłatności — postaw pracowni kawę.",
      coinCaption: "100% FREE · BEZ ŚCIEMY",
      aboutLead: "Inżynier z krwi, kości i przekonania.",
      aboutBody:
        "Robię gry po swojemu — bez ściemy, bez wciskania kitu, bez reklam i bez mikropłatności. Czysta mechanika, szacunek dla gracza i otwarty kod. Wszystko tutaj jest w pełni darmowe.",
      aboutPrompt:
        "Jeśli moje darmowe projekty sprawiają Ci frajdę i chcesz postawić mi kawę, żeby w pracowni nie zabrakło paliwa — możesz wesprzeć mnie tutaj:",
      kofiBtn: "Postaw kawę na Ko-fi ↗",
      paypalBtn: "Wesprzyj przez PayPal.me ↗",
      qrKicker: "KOD QR PAYPAL.ME",
      qrCardTitle: "Zeskanuj i wesprzyj Jarka",
      enlargeQrBtn: "Powiększ QR",
      copyPaypalLink: "Skopiuj link",
      copied: "Skopiowano!",
      openPaypal: "Otwórz PayPal.me ↗",
      gamesTag: "02 · GRY HOGWORKS",
      gamesHeading: "Gry na Androida",
      gamesLead:
        "Kliknij zrzut ekranu, aby go powiększyć, pobierz APK lub sprawdź kod źródłowy na GitHubie.",
      hogdropCat: "GRA PLANSZOWA · OPEN-SOURCE",
      hogdropDesc:
        "Cyfrowa wersja klasycznej planszówki ze świnkami i kością. Rzucaj kostką, rozstawiaj świnki i sprawdź szczęście przeciwko botom lub znajomym po lokalnym Wi-Fi.",
      snapoCat: "PUZZLE KLOCKOWE · MULTI-SKIN",
      snapoDesc:
        "Satysfakcjonująca gra logiczna typu block puzzle z wieloma skórkami, czystą mechaniką układania siatki i płynną rozgrywką.",
      retrolcdCat: "HOŁD DLA HANDHELDÓW · MULTI-GAME",
      retrolcdDesc:
        "Hołd dla kieszonkowych konsol LCD z lat 90. z autentyczną segmentową grafiką, układem fizycznych przycisków i autorskimi skórkami.",
      downloadApk: "Pobierz APK (Android)",
      enlargeHogdrop: "Powiększ zrzut ekranu HogDrop",
      enlargeSnapo: "Powiększ zrzut ekranu Snapo",
      enlargeRetrolcd: "Powiększ zrzut ekranu RetroLCD",
      workshopTag: "INNE PROJEKTY",
      workshopTitle: "Warsztat",
      workshopDesc:
        "Poza grami w pracowni powstają czasem fizyczne prototypy, mechaniczne konstrukcje i własne narzędzia.",
      workshopCta: "Otwórz na hogworks.de ↗",
      githubTag: "03 · OPEN SOURCE",
      githubBlurb:
        "Wszystkie publiczne repozytoria, gry open-source, wydania APK i przyszłe projekty znajdziesz tutaj.",
      openGithub: "Otwórz GitHub",
      copyEmail: "Skopiuj e-mail",
      primaryStack: "Główny stack",
      publicRepoOne: "Publiczne repo",
      publicRepoMany: "Publiczne repo",
      totalStarOne: "Gwiazdka",
      totalStarMany: "Gwiazdki",
      closeDialog: "Zamknij okno",
      dockHome: "Start",
      dockSupport: "Wsparcie",
      dockGames: "Gry",
    },
  };

  let currentLang = "en";
  let lastRepoCount = 3;
  let lastStarCount = 1;

  function applyStaticConfig() {
    const domains = cfg.domains || {};
    document.querySelectorAll("[data-domain]").forEach((el) => {
      const key = el.getAttribute("data-domain");
      if (key && key !== "jarek" && domains[key]) {
        el.setAttribute("href", domains[key]);
      }
    });

    document.querySelectorAll("[data-domain-hash]").forEach((el) => {
      const raw = el.getAttribute("data-domain-hash") || "";
      const [key, hash] = raw.split(":");
      if (key && domains[key]) {
        el.setAttribute("href", `${domains[key]}${hash || ""}`);
      }
    });

    const support = cfg.support || {};
    document.querySelectorAll("[data-support]").forEach((el) => {
      const key = el.getAttribute("data-support");
      if (key && support[key]) {
        el.setAttribute("href", support[key]);
      }
    });

    if (Array.isArray(cfg.hogworksGames)) {
      cfg.hogworksGames.forEach((g) => {
        document.querySelectorAll(`[data-apk="${g.id}"]`).forEach((el) => {
          if (g.apk) el.setAttribute("href", g.apk);
        });
        document.querySelectorAll(`[data-github="${g.id}"]`).forEach((el) => {
          if (g.github) el.setAttribute("href", g.github);
        });
      });
    }

    const profileImg = document.getElementById("profileImage");
    const initials = document.getElementById("portraitInitials");
    if (profileImg && initials) {
      profileImg.addEventListener("error", () => {
        profileImg.hidden = true;
        initials.hidden = false;
      });
    }

    const profileUrl = `https://github.com/${encodeURIComponent(USERNAME)}`;
    const setHref = (id) => {
      const el = document.getElementById(id);
      if (el) el.href = profileUrl;
    };
    setHref("githubProfileBtn");
    setHref("footerGithubLink");
  }

  function detectLanguage() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && I18N[saved]) return saved;
    } catch {}

    if (cfg.defaultLang && cfg.defaultLang !== "auto" && I18N[cfg.defaultLang]) {
      return cfg.defaultLang;
    }

    const browserLang = (navigator.language || "en").toLowerCase();
    if (browserLang.startsWith("de")) return "de";
    if (browserLang.startsWith("pl")) return "pl";
    return "en";
  }

  function updateMetricLabels() {
    const dict = I18N[currentLang];
    const reposLbl = document.getElementById("metricReposLbl");
    const starsLbl = document.getElementById("metricStarsLbl");
    if (reposLbl) reposLbl.textContent = lastRepoCount === 1 ? dict.publicRepoOne : dict.publicRepoMany;
    if (starsLbl) starsLbl.textContent = lastStarCount === 1 ? dict.totalStarOne : dict.totalStarMany;
  }

  function setLanguage(lang) {
    if (!I18N[lang]) lang = "en";
    currentLang = lang;
    const dict = I18N[lang];

    document.documentElement.setAttribute("lang", lang);
    document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    updateMetricLabels();

    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {}
  }

  function initLanguage() {
    document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (lang) setLanguage(lang);
      });
    });
    setLanguage(detectLanguage());
  }

  function copyWithFeedback(text, btn, defaultKey) {
    const labelSpan = btn?.querySelector("span");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      if (labelSpan) {
        labelSpan.textContent = I18N[currentLang].copied;
        setTimeout(() => {
          labelSpan.textContent = I18N[currentLang][defaultKey];
        }, 1800);
      }
    });
  }

  function initDialogsAndCopy() {
    const qrDialog = document.getElementById("qrDialog");
    const openQrBtn = document.getElementById("openQrBtn");
    const closeQrBtn = document.getElementById("qrDialogClose");

    if (qrDialog && openQrBtn) {
      openQrBtn.addEventListener("click", () => qrDialog.showModal());
      if (closeQrBtn) closeQrBtn.addEventListener("click", () => qrDialog.close());
      qrDialog.addEventListener("click", (e) => {
        if (e.target === qrDialog) qrDialog.close();
      });
    }

    const lightbox = document.getElementById("lightboxDialog");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    if (lightbox && lightboxImg) {
      document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
        trigger.addEventListener("click", () => {
          const src = trigger.getAttribute("data-lightbox-src");
          const alt = trigger.getAttribute("data-lightbox-alt") || "Screenshot";
          if (!src) return;
          lightboxImg.src = src;
          lightboxImg.alt = alt;
          if (lightboxCaption) lightboxCaption.textContent = alt;
          lightbox.showModal();
        });
      });
      if (lightboxClose) lightboxClose.addEventListener("click", () => lightbox.close());
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) lightbox.close();
      });
    }

    const paypalUrl = cfg.support?.paypal || "https://www.paypal.com/paypalme/jarekporombka";
    const email = cfg.support?.email || "kontakt@hogworks.de";
    copyWithFeedback(paypalUrl, document.getElementById("copyPaypalBtn"), "copyPaypalLink");
    copyWithFeedback(email, document.getElementById("copyEmailBtn"), "copyEmail");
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
    if (refreshBtn) {
      refreshBtn.classList.add("is-spinning");
      refreshBtn.disabled = true;
    }

    const cached = readCache();
    const isFresh = cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS;

    if (!forceRefresh && isFresh) {
      setSyncBadge("cached", `Cached · ${formatRelativeTime(cached.fetchedAt)}`);
      renderGitHub(cached.profile, cached.repos);
      if (refreshBtn) {
        refreshBtn.classList.remove("is-spinning");
        refreshBtn.disabled = false;
      }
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
      renderGitHub(profile, repos);
    } catch {
      if (cached) {
        setSyncBadge("cached", `Offline cache · @${USERNAME}`);
        renderGitHub(cached.profile, cached.repos);
      } else {
        setSyncBadge("fallback", "Snapshot shown");
        renderGitHub(cfg.fallbackProfile || { login: USERNAME }, cfg.fallbackRepos || []);
      }
    } finally {
      if (refreshBtn) {
        refreshBtn.classList.remove("is-spinning");
        refreshBtn.disabled = false;
      }
    }
  }

  function renderGitHub(profile, rawRepos) {
    const repos = (Array.isArray(rawRepos) ? rawRepos : []).filter((r) => {
      if (!r || !r.name) return false;
      if (cfg.hideForks && r.fork) return false;
      return true;
    });

    repos.sort((a, b) => {
      if ((b.stargazers_count || 0) !== (a.stargazers_count || 0)) {
        return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      }
      return new Date(b.pushed_at || b.updated_at || 0) - new Date(a.pushed_at || a.updated_at || 0);
    });

    lastRepoCount = profile?.public_repos ?? repos.length;
    lastStarCount = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

    const langCounts = {};
    repos.forEach((r) => {
      if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    });
    const topLang = Object.entries(langCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "GDScript";

    const reposEl = document.getElementById("metricRepos");
    const starsEl = document.getElementById("metricStars");
    const stackEl = document.getElementById("metricStack");
    if (reposEl) reposEl.textContent = String(lastRepoCount);
    if (starsEl) starsEl.textContent = String(lastStarCount);
    if (stackEl) stackEl.textContent = topLang;
    updateMetricLabels();

    const listEl = document.getElementById("liveRepoList");
    if (!listEl) return;
    listEl.innerHTML = "";
    repos.slice(0, 6).forEach((repo) => {
      const a = document.createElement("a");
      a.className = "repo-item";
      a.href = repo.html_url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const head = document.createElement("div");
      head.className = "repo-item-head";
      const name = document.createElement("span");
      name.className = "repo-item-name";
      name.textContent = repo.name;
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      head.append(name, arrow);

      const desc = document.createElement("p");
      desc.className = "repo-item-desc";
      desc.textContent = repo.description || "Open-source repository on GitHub.";

      const parts = [];
      if (repo.language) parts.push(repo.language);
      if ((repo.stargazers_count || 0) > 0) parts.push(`★ ${repo.stargazers_count}`);
      if (repo.pushed_at) parts.push(formatRelativeTime(repo.pushed_at));

      const meta = document.createElement("span");
      meta.className = "repo-item-meta";
      meta.textContent = parts.join(" · ") || "GitHub";

      a.append(head, desc, meta);
      listEl.appendChild(a);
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

    let current = root.getAttribute("data-theme");
    if (!current) {
      if (cfg.defaultTheme === "dark" || cfg.defaultTheme === "light") {
        current = cfg.defaultTheme;
      } else {
        current = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      }
      root.setAttribute("data-theme", current);
    }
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

  function observeReveals() {
    const targets = document.querySelectorAll(".reveal:not(.is-visible)");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    targets.forEach((el) => observer.observe(el));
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

    if (sections.length === 0) return;

    function updateActive() {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      let active = sections[0];
      if (atBottom) {
        active = sections[sections.length - 1];
      } else {
        const y = window.scrollY + 180;
        for (const s of sections) {
          if (s.el.offsetTop <= y) active = s;
        }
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

  document.addEventListener("DOMContentLoaded", () => {
    applyStaticConfig();
    initLanguage();
    initTheme();
    initDialogsAndCopy();
    observeReveals();
    initMobileDockScrollSpy();

    const refreshBtn = document.getElementById("refreshReposBtn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => fetchGitHubData({ forceRefresh: true }));
    }

    fetchGitHubData();
  });
})();
