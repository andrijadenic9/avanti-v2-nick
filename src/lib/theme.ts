export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

/** Glass is an independent material switch layered on top of Light or Dark. */
export const GLASS_STATES = ["on", "off"] as const;
export type Glass = (typeof GLASS_STATES)[number];

/** localStorage key holding the user's explicit theme choice. */
export const THEME_STORAGE_KEY = "avanti-theme";
/** localStorage key holding the Glass on/off choice. */
export const GLASS_STORAGE_KEY = "avanti-glass";
/**
 * First visit (nothing stored yet): flat Dark, Glass OFF (owner decision,
 * Dec 2026), whatever the OS light/dark preference. Any explicit choice is
 * persisted and wins from then on; all four states stay one toggle away.
 */
export const DEFAULT_THEME: Theme = "dark";
export const DEFAULT_GLASS: Glass = "off";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

export function isGlass(value: unknown): value is Glass {
  return value === "on" || value === "off";
}
