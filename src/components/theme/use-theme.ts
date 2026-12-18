"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { DEFAULT_THEME, THEME_STORAGE_KEY, isTheme, type Theme } from "@/lib/theme";

/* The DOM attribute <html data-theme> is the single source of truth: the
   inline ThemeScript sets it before first paint, and this hook only reads
   and writes it. No React context needed. */

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // Keep several open tabs in sync.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    apply(isTheme(event.newValue) ? event.newValue : DEFAULT_THEME);
  };
  window.addEventListener("storage", onStorage);

  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}

function readTheme(): Theme {
  const value = document.documentElement.getAttribute("data-theme");
  return isTheme(value) ? value : DEFAULT_THEME;
}

/** Keeps the browser UI tint (mobile address bar) in step with the canvas. */
function syncMetaThemeColor() {
  const color = getComputedStyle(document.documentElement).getPropertyValue("--canvas").trim();
  if (!color) return;
  let meta = document.head.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.content = color;
}

function apply(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  syncMetaThemeColor();
}

/** `theme` is `undefined` during SSR and hydration; read the DOM attribute then. */
export function useTheme() {
  const theme = useSyncExternalStore<Theme | undefined>(subscribe, readTheme, () => undefined);

  useEffect(() => {
    syncMetaThemeColor();
  }, []);

  const setTheme = useCallback((next: Theme) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable (private mode): the switch still applies */
    }
    apply(next);
  }, []);

  const toggleTheme = useCallback(
    () => setTheme(readTheme() === "dark" ? "light" : "dark"),
    [setTheme],
  );

  return { theme, setTheme, toggleTheme };
}
