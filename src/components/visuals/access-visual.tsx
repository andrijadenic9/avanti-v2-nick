import { cn } from "@/lib/cn";
import { VisualCard, VisualRoot } from "./parts";

const apps = ["Google", "AI ELD", "Slack", "HubSpot"] as const;

const people = [
  { name: "Maria Lopez", team: "Dispatch", access: [true, true, true, false] },
  { name: "Aisha Khan", team: "Safety", access: [true, true, false, false] },
  { name: "Kevin Nguyen", team: "Accounting", access: [true, false, true, true] },
  { name: "Tanya Reed", team: "Dispatch", access: [true, true, true, false] },
] as const;

const audit = [
  { time: "9:41 AM", event: "Jake Miller signed in", detail: "2FA verified" },
  { time: "9:38 AM", event: "Login alert", detail: "New device" },
  { time: "9:12 AM", event: "Slack access removed", detail: "Daniel Brooks" },
  { time: "8:55 AM", event: "Role changed to Manager", detail: "Aisha Khan" },
  { time: "8:30 AM", event: "Trusted device added", detail: "Maria Lopez" },
] as const;

/**
 * `table`: who can open which app, with the latest audit entry.
 * `audit`: the audit log itself (sign-ins, alerts, access changes).
 */
export function AccessVisual({ variant = "table" }: { variant?: "table" | "audit" }) {
  return (
    <VisualRoot className="w-[27em]">
      <VisualCard>{variant === "table" ? <AccessTable /> : <AuditLog />}</VisualCard>
    </VisualRoot>
  );
}

const columns = "grid grid-cols-[1fr_repeat(4,4.3em)] items-center";

function AccessTable() {
  return (
    <>
      {/* Font size goes on the labels, not the grid: the em columns must match the rows. */}
      <div className={cn(columns, "pb-[0.45em] text-ink-2")}>
        <span className="text-[0.8em]">Person</span>
        {apps.map((app) => (
          <span key={app} className="text-center text-[0.8em] whitespace-nowrap">
            {app}
          </span>
        ))}
      </div>
      <ul className="divide-y divide-line border-t border-line">
        {people.map((person) => (
          <li key={person.name} className={cn(columns, "py-[0.55em]")}>
            <span>
              <span className="block text-[0.95em] font-medium">{person.name}</span>
              <span className="block text-[0.78em] text-ink-2">{person.team}</span>
            </span>
            {person.access.map((has, index) => (
              <span key={index} className="grid place-items-center">
                <span
                  className={cn(
                    "size-[0.75em] rounded-full",
                    has ? "bg-accent" : "border-[0.12em] border-line",
                  )}
                />
              </span>
            ))}
          </li>
        ))}
      </ul>
      <p className="mt-[0.8em] flex items-center gap-[0.5em] rounded-[0.7em] bg-panel px-[0.8em] py-[0.55em] text-[0.8em] text-ink-2">
        <ClockGlyph />
        <span>
          <span className="text-ink">Role changed</span> · Aisha Khan to Manager · 8:55 AM
        </span>
      </p>
    </>
  );
}

function AuditLog() {
  return (
    <>
      <div className="flex items-baseline justify-between pb-[0.6em]">
        <span className="font-semibold">Audit log</span>
        <span className="text-[0.8em] text-ink-2">Today</span>
      </div>
      <ul className="divide-y divide-line border-t border-line">
        {audit.map((row) => (
          <li
            key={row.time}
            className="grid grid-cols-[4.6em_1fr_auto] items-center gap-[0.8em] py-[0.6em]"
          >
            <span className="text-[0.8em] text-ink-2 tabular-nums">{row.time}</span>
            <span className="text-[0.95em]">{row.event}</span>
            <span className="text-[0.8em] whitespace-nowrap text-ink-2">{row.detail}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function ClockGlyph() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-[1.15em] shrink-0 fill-none stroke-current"
      strokeWidth="1.5"
    >
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 4.75V8l2 1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
