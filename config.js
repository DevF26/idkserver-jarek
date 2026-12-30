/**
 * Central portfolio configuration for Jarek Porombka (jarek.idkserver.de).
 * Edit text, photo path, project covers, or GitHub options here.
 */
window.PORTFOLIO_CONFIG = {
  // Identity & branding
  name: "Jarek Porombka",
  eyebrow: "JAREK POROMBKA · GAMES & SOFTWARE",
  initials: "JP",
  defaultTheme: "light", // "light" or "dark"

  // Network links
  domains: {
    hub: "https://idkserver.de",
    franek: "https://franek.idkserver.de",
    jarek: "https://jarek.idkserver.de",
  },

  // Hero copy
  headlinePrefix: "Indie games",
  headlineJoin: "&",
  headlineHighlight: "software.",
  intro:
    "Building ad-free indie games, Android apps, and software tools — developed openly from my corner of idkserver.de.",
  useGitHubBioIfAvailable: false,

  // Optional profile photo: drop your image into assets/ and set e.g. "assets/profile.jpg"
  // Leave null to display the styled Material 3 Expressive monogram emblem (zero 404 requests).
  photoUrl: null,

  // GitHub integration (works on pure static hosting via public GitHub REST API)
  githubUsername: "jarekporombka",
  githubCacheMinutes: 30,
  hideForks: true,
  hideArchivedInFeatured: true,
  maxFeaturedRepos: 4,

  // Optional: pin specific repository names to always appear first, e.g. ["HogDrop"]
  featuredRepos: [],

  // Optional: hide specific repository names, e.g. ["jarekporombka"]
  excludedRepos: [],

  // Optional: custom metadata & cover screenshot overrides per repository name
  repoOverrides: {
    HogDrop: {
      category: "GAME DEV · ANDROID",
      tags: ["Godot", "Android"],
      // coverImage: "assets/hogdrop.png",
    },
  },

  // Optional extra links shown in the GitHub section (leave empty if unused)
  socialLinks: [
    // { label: "Email", href: "mailto:you@example.com" },
  ],

  // Offline / rate-limit fallback snapshot (used only if GitHub API is unreachable and no cache exists)
  fallbackProfile: {
    login: "jarekporombka",
    name: "Jarek Porombka",
    html_url: "https://github.com/jarekporombka",
    public_repos: 1,
    followers: 0,
    bio: null,
  },
  fallbackRepos: [
    {
      name: "HogDrop",
      html_url: "https://github.com/jarekporombka/HogDrop",
      description:
        "HogDrop is a classic turn-based dice game inspired by the traditional wooden pig dice game Schweinchenspiel. Built with Godot, designed specifically for Android, completely free, open-source, and ad-free.",
      language: "GDScript",
      stargazers_count: 1,
      forks_count: 0,
      fork: false,
      archived: false,
      homepage: null,
      topics: [],
      default_branch: "main",
      pushed_at: "2026-12-30T16:20:44Z",
      updated_at: "2026-12-30T16:22:29Z",
      license: { spdx_id: "GPL-3.0", name: "GNU General Public License v3.0" },
    },
  ],
};
