export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

/**
 * localStorage key holding the visitor's explicit choice. New for the
 * "simple" redesign, so choices saved on the old four-state site (key
 * `avanti-theme`) never override the new Light default.
 */
export const THEME_STORAGE_KEY = "avanti-hub-theme";

/** First visit (nothing stored): Light, whatever the OS preference. */
export const DEFAULT_THEME: Theme = "light";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}
