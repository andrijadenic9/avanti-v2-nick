/**
 * US time formatting for the code-built mockups (12-hour clock).
 * Inputs are plain numbers so the mocks stay deterministic (no Date / Intl,
 * which would differ between server render and the visitor's locale).
 */

function split(totalMinutes: number) {
  const minutes = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(minutes / 60);
  const m = minutes % 60;
  return { h12: h24 % 12 === 0 ? 12 : h24 % 12, m, pm: h24 >= 12 };
}

/** 581 → "9:41 AM" (minutes after midnight). */
export function clock12(totalMinutes: number): string {
  const { h12, m, pm } = split(totalMinutes);
  return `${h12}:${String(m).padStart(2, "0")} ${pm ? "PM" : "AM"}`;
}

/** 34_865 → "9:41:05 AM" (seconds after midnight). */
export function clock12s(totalSeconds: number): string {
  const s = ((Math.round(totalSeconds) % 86_400) + 86_400) % 86_400;
  const { h12, m, pm } = split(Math.floor(s / 60));
  return `${h12}:${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")} ${pm ? "PM" : "AM"}`;
}

/** Hours (may be fractional) → "7:00 AM", 15.5 → "3:30 PM". */
export function hour12(hours: number): string {
  return clock12(hours * 60);
}

/** Compact axis label: 0 → "12a", 7 → "7a", 15 → "3p". */
export function hourTick(hours: number): string {
  const { h12, pm } = split(hours * 60);
  return `${h12}${pm ? "p" : "a"}`;
}

/** 7, 15 → "7:00 AM – 3:00 PM". */
export function hourRange(from: number, to: number): string {
  return `${hour12(from)} – ${hour12(to)}`;
}
