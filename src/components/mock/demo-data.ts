/* ==========================================================================
   Demo data for code-built mockups. Fictional people and generic,
   unbranded app names only — no third-party logos or products (brand
   guardrail). Google Workspace appears because its sync is a verified
   capability.
   ========================================================================== */

import type { Status } from "./mock-ui";

export type DemoPerson = {
  readonly name: string;
  readonly initials: string;
  readonly role: string;
  readonly status: Status;
};

/**
 * The fictional customer every mockup is set in: a US logistics company.
 * One cast, reused everywhere, so names, initials and roles stay consistent.
 */
export const company = {
  name: "Northstar Freight",
  domain: "northstarfreight.com",
  hq: "Chicago HQ",
  /** Central Time — the company runs on Chicago time. */
  timezone: "CT",
} as const;

/** Initials are unique across the cast (they double as React keys). */
export const people = {
  hannah: { name: "Hannah Patel", initials: "HP", role: "HR Partner", status: "online" },
  marcus: { name: "Marcus Vance", initials: "MV", role: "Dispatcher", status: "online" },
  maya: { name: "Maya Chen", initials: "MC", role: "Account Executive", status: "online" },
  tyler: { name: "Tyler Brooks", initials: "TB", role: "Systems Engineer", status: "idle" },
  rachel: { name: "Rachel Morales", initials: "RM", role: "Head of Sales", status: "online" },
  ethan: { name: "Ethan Walsh", initials: "EW", role: "IT Operations Lead", status: "online" },
  sarah: { name: "Sarah Jenkins", initials: "SJ", role: "Operations Manager", status: "online" },
  david: { name: "David Okafor", initials: "DO", role: "Sales Representative", status: "absent" },
  emily: { name: "Emily Carter", initials: "EC", role: "Support Engineer", status: "offline" },
  jordan: { name: "Jordan Reyes", initials: "JR", role: "Warehouse Supervisor", status: "idle" },
  nina: { name: "Nina Hayes", initials: "NH", role: "Sales Operations", status: "idle" },
} as const satisfies Record<string, DemoPerson>;

/** "Marcus Vance" → "Marcus V." */
export function shortName(person: DemoPerson): string {
  const [first = "", last = ""] = person.name.split(" ");
  return last ? `${first} ${last[0]}.` : first;
}

/** "Marcus Vance" → "Marcus" */
/** "Sarah Jenkins" → "S. Jenkins" (how older tools abbreviate a name). */
export function initialLast(person: DemoPerson): string {
  const [first = "", last = ""] = person.name.split(" ");
  return last ? `${first[0] ?? ""}. ${last}` : first;
}

export function firstName(person: DemoPerson): string {
  return person.name.split(" ")[0] ?? person.name;
}

/** "Hannah Patel" → "h.patel@northstarfreight.com" */
export function workEmail(person: DemoPerson): string {
  const [first = "", last = ""] = person.name.toLowerCase().split(" ");
  return `${first[0] ?? ""}.${last}@${company.domain}`;
}

export type DemoApp = {
  readonly name: string;
  readonly monogram: string;
  readonly kind: "Internal" | "Web app" | "Workspace";
};

export const apps = {
  workspace: { name: "Google Workspace", monogram: "GW", kind: "Workspace" },
  portal: { name: "HR Portal", monogram: "HP", kind: "Internal" },
  fieldOps: { name: "Field Ops", monogram: "FO", kind: "Internal" },
  finance: { name: "Finance Suite", monogram: "FS", kind: "Web app" },
  docs: { name: "Docs Hub", monogram: "DH", kind: "Internal" },
  analytics: { name: "Analytics", monogram: "AN", kind: "Web app" },
  salesDesk: { name: "Sales Desk", monogram: "SD", kind: "Web app" },
  quotes: { name: "Quote Builder", monogram: "QB", kind: "Internal" },
  console: { name: "Admin Console", monogram: "AC", kind: "Internal" },
  assets: { name: "Asset Tracker", monogram: "AT", kind: "Web app" },
} as const satisfies Record<string, DemoApp>;
