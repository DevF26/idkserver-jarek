/**
 * Central configuration for jarek.idkserver.de (HogWorks Companion & Support Page).
 * Adjust URLs, screenshots, or defaults here without editing HTML or app logic.
 */
window.PORTFOLIO_CONFIG = {
  name: "Jarek Porombka",
  initials: "JP",
  defaultTheme: "auto", // "auto" (prefers-color-scheme), "light", or "dark"
  defaultLang: "auto", // "auto" (navigator.language), "de", "en", or "pl"

  // Network links
  domains: {
    hub: "https://idkserver.de",
    franek: "https://franek.idkserver.de",
    jarek: "https://jarek.idkserver.de",
    hogworks: "https://hogworks.de",
    books: "https://books.idkserver.de",
  },

  // Copied HogWorks visual assets
  photoUrl: "assets/hogworks/avatar.jpg",

  // Support & contact
  support: {
    kofi: "https://ko-fi.com/jarekporombka",
    paypal: "https://www.paypal.com/paypalme/jarekporombka",
    email: "kontakt@hogworks.de",
    paypalQr: "assets/hogworks/paypal-qr.svg",
  },

  // Featured HogWorks games
  hogworksGames: [
    {
      id: "hogdrop",
      name: "HogDrop",
      fig: "FIG. 01",
      screenshot: "assets/hogworks/hogdrop.jpg",
      github: "https://github.com/jarekporombka/HogDrop",
      apk: "https://github.com/jarekporombka/HogDrop/releases/download/v1.0/HogDrop_v1.0.apk",
    },
    {
      id: "snapo",
      name: "Snapo",
      fig: "FIG. 02",
      screenshot: "assets/hogworks/snapo.jpg",
      github: "https://github.com/jarekporombka/Snapo",
      apk: "https://github.com/jarekporombka/Snapo/releases/latest/download/Snapo.apk",
    },
    {
      id: "retrolcd",
      name: "RetroLCD",
      fig: "FIG. 03",
      screenshot: "assets/hogworks/retrolcd.jpg",
      github: "https://github.com/jarekporombka/RetroLCD",
      apk: "https://github.com/jarekporombka/RetroLCD/releases/latest/download/RetroLCD.apk",
    },
  ],

  // GitHub live stats integration
  githubUsername: "jarekporombka",
  githubCacheMinutes: 30,
  hideForks: true,

  // Offline / rate-limit fallback snapshot
  fallbackProfile: {
    login: "jarekporombka",
    name: "Jarek Porombka",
    html_url: "https://github.com/jarekporombka",
    public_repos: 3,
    followers: 0,
    bio: null,
  },
  fallbackRepos: [
    {
      name: "HogDrop",
      html_url: "https://github.com/jarekporombka/HogDrop",
      description:
        "Digital tribute to the classic dice-and-pigs tabletop board game Schweinchenspiel. Built with Godot for Android, open-source and ad-free.",
      language: "GDScript",
      stargazers_count: 1,
      forks_count: 0,
      fork: false,
      archived: false,
      pushed_at: "2026-12-30T16:20:44Z",
      updated_at: "2026-12-30T16:22:29Z",
    },
    {
      name: "Snapo",
      html_url: "https://github.com/jarekporombka/Snapo",
      description:
        "Tactile multi-skin block puzzle game built around satisfying grid-fitting mechanics and pure logical flow.",
      language: "GDScript",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      archived: false,
      pushed_at: "2026-12-30T16:20:44Z",
      updated_at: "2026-12-30T16:22:29Z",
    },
    {
      name: "RetroLCD",
      html_url: "https://github.com/jarekporombka/RetroLCD",
      description:
        "1990s handheld multi-game tribute with authentic segmented LCD aesthetics and custom console skins.",
      language: "GDScript",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      archived: false,
      pushed_at: "2026-12-30T16:20:44Z",
      updated_at: "2026-12-30T16:22:29Z",
    },
  ],
};
