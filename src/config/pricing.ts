/* ==========================================================================
   PRICING — single source of truth for every number on /pricing.
   --------------------------------------------------------------------------
   ⚠ PLACEHOLDER VALUES. Final USD prices are not fixed yet (spec: `$X` and
   `$Y` per user per month). Edit the numbers below and the whole pricing page
   (cards, animated counters, annual savings) updates automatically.
   ========================================================================== */

export const PRICING = {
  currencySymbol: "$",
  /** Shown after every per-seat price. */
  unit: "/ user / month",
  /** Annual billing discount (0.2 = "Save 20%"). */
  annualDiscount: 0.2,

  /** PRICING.starter — placeholder for `$X / user / month` (billed monthly). */
  starter: { monthly: 8 },
  /** PRICING.growth — placeholder for `$Y / user / month` (billed monthly). */
  growth: { monthly: 16 },
  /** Enterprise is quoted individually. */
  enterprise: { label: "Custom Pricing" },
} as const;

export type Billing = "monthly" | "annual";

/** Effective per-user monthly price for a billing cycle. */
export function pricePerMonth(monthly: number, billing: Billing): number {
  const value = billing === "annual" ? monthly * (1 - PRICING.annualDiscount) : monthly;
  return Math.round(value * 100) / 100;
}

/** "Save 20%" label derived from the discount. */
export const annualSavingsLabel = `Save ${Math.round(PRICING.annualDiscount * 100)}%`;
