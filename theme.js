"use strict";

// Apply the saved theme before styles render to avoid a bright first frame.
(() => {
  const storageKey = "coffee-client-theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const validPreference = (value) =>
    ["system", "light", "dark"].includes(value) ? value : "system";
  let preference = "system";
  try {
    preference = validPreference(window.localStorage.getItem(storageKey));
  } catch {
    // Theme selection still works when browser storage is unavailable.
  }

  function applyTheme() {
    const theme =
      preference === "system"
        ? systemTheme.matches
          ? "dark"
          : "light"
        : preference;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content =
      theme === "dark" ? "#211913" : "#f6f1e8";
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  window.addEventListener("DOMContentLoaded", () => {
    const select = document.querySelector("#theme-select");
    select.value = preference;
    select.closest(".theme-control").hidden = false;
    select.addEventListener("change", () => {
      preference = validPreference(select.value);
      applyTheme();
      try {
        window.localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the chosen theme for this page even if it cannot be saved.
      }
    });
    window.addEventListener("storage", (event) => {
      if (event.key === storageKey || event.key === null) {
        try {
          preference = validPreference(window.localStorage.getItem(storageKey));
        } catch {
          return;
        }
        select.value = preference;
        applyTheme();
      }
    });
  });
})();
