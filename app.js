"use strict";
// Keep links shared from the former guide useful without retaining its UI.
const legacyGuides = {
  start: "Getting-started",
  "install-windows": "Getting-started",
  "install-macos": "Getting-started",
  "install-linux": "Getting-started",
  profiles: "Creating-a-profile",
  play: "Launching-Minecraft",
  bedrock: "Minecraft-for-Windows",
  library: "Managing-profiles",
  import: "Importing-modpacks",
  accounts: "Accounts",
  content: "Mods-shaders-and-texture-packs",
  browse: "Browsing-content",
  "local-content": "Importing-local-content",
  "mod-updates": "Updating-mods",
  skins: "Skins",
  capes: "Capes",
  duplicate: "Duplicating-profiles",
  appearance: "Appearance-and-Discord",
  advanced: "Java-and-memory",
  snapshots: "Snapshots-and-pre-releases",
  files: "Files-and-backups",
  updates: "Updating-Coffee-Client",
  console: "Console-and-logs",
  privacy: "Privacy-and-sharing",
  help: "Troubleshooting",
};
function openLegacyGuide() {
  const guide = Object.hasOwn(legacyGuides, window.location.hash.slice(1))
    ? legacyGuides[window.location.hash.slice(1)]
    : null;
  if (guide)
    window.location.replace(
      `https://github.com/FlurryOG/CoffeeClient/wiki/${guide}`,
    );
}
openLegacyGuide();
window.addEventListener("hashchange", openLegacyGuide);

const communityCards = [...document.querySelectorAll("[data-community]")];
const communitySwitch = document.querySelector("#community-switch");
let switchingCommunity = false;

communitySwitch.addEventListener("click", () => {
  if (switchingCommunity) return;
  switchingCommunity = true;
  communitySwitch.setAttribute("aria-disabled", "true");
  const front = communityCards.find((card) =>
    card.classList.contains("is-front"),
  );
  const back = communityCards.find((card) => card !== front);
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  front.classList.add("is-leaving");
  window.setTimeout(
    () => {
      front.classList.replace("is-front", "is-back");
      back.classList.replace("is-back", "is-front");
      front.inert = true;
      front.setAttribute("aria-hidden", "true");
      back.inert = false;
      back.removeAttribute("aria-hidden");
      document.querySelector("#community-current").textContent =
        back.querySelector("h3").textContent;
      communitySwitch.setAttribute(
        "aria-label",
        `Switch server: show ${front.querySelector("h3").textContent} on top`,
      );
      front.classList.remove("is-leaving");
      window.setTimeout(
        () => {
          switchingCommunity = false;
          communitySwitch.removeAttribute("aria-disabled");
        },
        reducedMotion ? 0 : 320,
      );
    },
    reducedMotion ? 0 : 300,
  );
});

async function loadCommunity(card) {
  const presence = card.querySelector(".discord-presence");
  try {
    const response = await fetch(
      `https://discord.com/api/guilds/${card.dataset.community}/widget.json?v=${Math.floor(Date.now() / 300000)}`,
      {
        signal: AbortSignal.timeout(12000),
        cache: "no-store",
      },
    );
    if (!response.ok) throw new Error("Discord widget unavailable");
    const data = await response.json();
    presence.textContent = `${Number.isFinite(data.presence_count) ? data.presence_count : 0} members online`;
    presence.classList.add("is-online");
    const list = card.querySelector("ul");
    for (const member of (Array.isArray(data.members)
      ? data.members
      : []
    ).slice(0, 6)) {
      const item = document.createElement("li");
      const avatar = document.createElement("img");
      avatar.alt = "";
      avatar.width = avatar.height = 28;
      avatar.loading = "lazy";
      try {
        const url = new URL(member.avatar_url);
        if (
          url.protocol === "https:" &&
          ["cdn.discordapp.com", "cdn.discordapp.net"].includes(url.hostname)
        )
          avatar.src = url.href;
      } catch {
        /* Keep the avatar space when Discord omits an image. */
      }
      const name = document.createElement("span");
      name.textContent = member.username || "Discord member";
      item.append(avatar, name);
      list.append(item);
    }
    if (data.instant_invite) {
      const invite = new URL(data.instant_invite);
      if (
        invite.protocol === "https:" &&
        ["discord.com", "discord.gg"].includes(invite.hostname)
      )
        card.querySelector(".discord-footer a").href = invite.href;
    }
  } catch {
    presence.textContent =
      "Online list unavailable. You're still welcome to join.";
  }
}

communityCards.forEach(loadCommunity);

// GitHub supplies these aggregate asset counts; this website does not track
// launcher installs. Count only the three packages highlighted on the site.
const releaseDownloadAssets = {
  windows: /^Coffee-Client-Setup\.exe$/i,
  linux: /^Coffee-Client-[\w.-]+\.AppImage$/i,
  macos: /^Coffee-Client-[\w.-]+-mac-universal\.dmg$/i,
};

async function showReleaseDownloads() {
  const counters = document.querySelectorAll("[data-release-downloads]");
  if (!counters.length) return;

  try {
    const response = await fetch(
      "https://api.github.com/repos/FlurryOG/CoffeeClient/releases/latest",
      {
        credentials: "omit",
        signal: AbortSignal.timeout(6000),
      },
    );
    if (!response.ok) return;

    const release = await response.json();
    const version = release?.tag_name;
    if (
      typeof version !== "string" ||
      !/^v?\d+\.\d+\.\d+(?:[-+][\w.-]+)?$/.test(version) ||
      !Array.isArray(release.assets)
    ) return;

    const formatCount = new Intl.NumberFormat();
    for (const counter of counters) {
      const pattern = releaseDownloadAssets[counter.dataset.releaseDownloads];
      if (!pattern) continue;

      const packages = release.assets.filter((asset) =>
        typeof asset?.name === "string" && pattern.test(asset.name),
      );
      if (packages.length !== 1) continue;

      const count = packages[0].download_count;
      if (!Number.isSafeInteger(count) || count < 0) continue;

      const noun = count === 1 ? "download" : "downloads";
      counter.textContent = `${formatCount.format(count)} ${noun} for ${version}`;
      counter.hidden = false;
    }
  } catch {
    // The download links still work; never show a fabricated count.
  }
}

showReleaseDownloads();
