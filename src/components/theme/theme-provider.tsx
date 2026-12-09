"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_GLASS,
  DEFAULT_THEME,
  GLASS_STORAGE_KEY,
  THEME_STORAGE_KEY,
  isGlass,
  isTheme,
  type Glass,
  type Theme,
} from "@/lib/theme";

type Point = { x: number; y: number };

type ThemeContextValue = {
  /** `undefined` during SSR/hydration — the DOM attribute is the source of truth. */
  theme: Theme | undefined;
  /** Independent Glass material switch; `undefined` during SSR/hydration. */
  glass: Glass | undefined;
  /** Pass `origin` (viewport px) to reveal the change as an expanding circle. */
  setTheme: (theme: Theme, origin?: Point) => void;
  toggleTheme: (origin?: Point) => void;
  setGlass: (glass: Glass, origin?: Point) => void;
  toggleGlass: (origin?: Point) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/* ---------- DOM store: <html data-theme data-glass> ----------------------- */

const ATTRS = ["data-theme", "data-glass"];

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ATTRS });
  return () => observer.disconnect();
}

function readTheme(): Theme {
  const value = document.documentElement.getAttribute("data-theme");
  return isTheme(value) ? value : DEFAULT_THEME;
}

function readGlass(): Glass {
  const value = document.documentElement.getAttribute("data-glass");
  return isGlass(value) ? value : DEFAULT_GLASS;
}

/** A primitive snapshot keeps useSyncExternalStore referentially stable. */
function getSnapshot(): string {
  return `${readTheme()}|${readGlass()}`;
}

function getServerSnapshot(): string | undefined {
  return undefined;
}

function store(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable (private mode) — the switch still applies */
  }
}

/** Keeps the browser UI tint in sync with the page canvas token. */
function syncMetaThemeColor() {
  const color = getComputedStyle(document.documentElement).getPropertyValue("--bg-canvas").trim();
  if (!color) return;
  let meta = document.head.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.content = color;
}

function applyAttr(name: string, value: string) {
  document.documentElement.setAttribute(name, value);
  syncMetaThemeColor();
}

/**
 * Applies an appearance change. With an `origin`, the new look is revealed as
 * a circle expanding from that point (View Transitions API); otherwise — or
 * with reduced motion / no API support — it switches instantly.
 */
function revealChange(apply: () => void, origin?: Point) {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!origin || reduceMotion || typeof document.startViewTransition !== "function") {
    apply();
    return;
  }

  root.setAttribute("data-vt", "theme");
  const transition = document.startViewTransition(apply);
  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );

  transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${origin.x}px ${origin.y}px)`,
            `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
          ],
        },
        {
          duration: 760,
          easing: "cubic-bezier(0.76, 0, 0.24, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      /* transition skipped — the change is already applied */
    });

  transition.finished.finally(() => root.removeAttribute("data-vt"));
}

/* ---------- Provider ------------------------------------------------------- */

export function ThemeProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [themeValue, glassValue] = snapshot?.split("|") ?? [];
  const theme = isTheme(themeValue) ? themeValue : undefined;
  const glass = isGlass(glassValue) ? glassValue : undefined;

  useEffect(() => {
    syncMetaThemeColor();

    // Keep multiple open tabs in sync.
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) {
        applyAttr("data-theme", isTheme(event.newValue) ? event.newValue : DEFAULT_THEME);
      } else if (event.key === GLASS_STORAGE_KEY) {
        applyAttr("data-glass", isGlass(event.newValue) ? event.newValue : DEFAULT_GLASS);
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setTheme = useCallback((next: Theme, origin?: Point) => {
    store(THEME_STORAGE_KEY, next);
    if (readTheme() === next) return;
    revealChange(() => applyAttr("data-theme", next), origin);
  }, []);

  const toggleTheme = useCallback(
    (origin?: Point) => setTheme(readTheme() === "dark" ? "light" : "dark", origin),
    [setTheme],
  );

  const setGlass = useCallback((next: Glass, origin?: Point) => {
    store(GLASS_STORAGE_KEY, next);
    if (readGlass() === next) return;
    revealChange(() => applyAttr("data-glass", next), origin);
  }, []);

  const toggleGlass = useCallback(
    (origin?: Point) => setGlass(readGlass() === "on" ? "off" : "on", origin),
    [setGlass],
  );

  const value = useMemo(
    () => ({ theme, glass, setTheme, toggleTheme, setGlass, toggleGlass }),
    [theme, glass, setTheme, toggleTheme, setGlass, toggleGlass],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within <ThemeProvider>");
  return context;
}
