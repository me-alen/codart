export type Theme = "dark" | "light";

export const THEME_KEY = "codart-theme";

/**
 * Runs as a blocking inline script in <head>, before the body parses, so the
 * correct theme is on <html> for the very first paint — no flash of the wrong
 * one. It is stringified rather than imported, because a module would load too
 * late to matter.
 *
 * Resolution order: an explicit saved choice, otherwise the OS preference,
 * otherwise dark (the design's home).
 */
export const themeScript = `
(function () {
  try {
    var saved = localStorage.getItem("${THEME_KEY}");
    var theme = saved === "light" || saved === "dark"
      ? saved
      : (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
  }
})();
`;
