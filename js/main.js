(() => {
  const KEY = "mh-theme";
  const root = document.documentElement;

  function apply(theme) {
    if (theme === "dark" || theme === "light") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      const isDark =
        theme === "dark" ||
        (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
      btn.textContent = isDark ? "☀" : "☾";
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (_) {}
  apply(saved);

  document.addEventListener("DOMContentLoaded", () => {
    apply(saved);

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = root.getAttribute("data-theme");
        const sysDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const next = current === "dark" || (!current && sysDark) ? "light" : "dark";
        saved = next;
        apply(next);
        try {
          localStorage.setItem(KEY, next);
        } catch (_) {}
      });
    }

    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  });
})();
