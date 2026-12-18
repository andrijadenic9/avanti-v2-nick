import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

/**
 * Zero-flash theme bootstrap. Runs synchronously in <head> before first paint:
 *   data-theme = stored choice → DEFAULT_THEME ("light")
 * It never reads `prefers-color-scheme`: a fresh visitor always gets Light.
 * Also flags `data-js`, so scroll reveals only wait when JS actually runs.
 */
const script = `(function(){var d=document.documentElement;d.setAttribute("data-js","");try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");d.setAttribute("data-theme",s==="light"||s==="dark"?s:"${DEFAULT_THEME}")}catch(e){d.setAttribute("data-theme","${DEFAULT_THEME}")}})();`;

export function ThemeScript() {
  return <script id="avanti-theme-init" dangerouslySetInnerHTML={{ __html: script }} />;
}
