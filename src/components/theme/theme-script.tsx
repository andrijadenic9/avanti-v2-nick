import { DEFAULT_GLASS, DEFAULT_THEME, GLASS_STORAGE_KEY, THEME_STORAGE_KEY } from "@/lib/theme";

/**
 * Zero-flash appearance bootstrap. Runs synchronously in <head> before first
 * paint and sets both switches on <html>:
 *   data-theme: stored choice → DEFAULT_THEME ("dark")
 *   data-glass: stored choice → DEFAULT_GLASS ("off")
 * It never reads `prefers-color-scheme`: a fresh visitor always gets flat Dark.
 * Also flags `data-js` so CSS-driven reveal animations only wait for JS when
 * JS is actually available.
 */
const script = `(function(){var d=document.documentElement;d.setAttribute("data-js","");try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");var t=s==="light"||s==="dark"?s:"${DEFAULT_THEME}";d.setAttribute("data-theme",t);var g=localStorage.getItem("${GLASS_STORAGE_KEY}");d.setAttribute("data-glass",g==="on"||g==="off"?g:"${DEFAULT_GLASS}")}catch(e){d.setAttribute("data-theme","${DEFAULT_THEME}");d.setAttribute("data-glass","${DEFAULT_GLASS}")}})();`;

export function ThemeScript() {
  return <script id="avanti-theme-init" dangerouslySetInnerHTML={{ __html: script }} />;
}
