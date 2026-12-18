import { VisualCard, VisualRoot } from "./parts";

const audit = [
  { time: "9:41 AM", event: "Jake Miller signed in", detail: "2FA verified" },
  { time: "9:38 AM", event: "Login alert", detail: "New device" },
  { time: "9:12 AM", event: "Slack access removed", detail: "Daniel Brooks" },
  { time: "8:55 AM", event: "Role changed to Manager", detail: "Aisha Khan" },
  { time: "8:30 AM", event: "Trusted device added", detail: "Maria Lopez" },
] as const;

/** The audit log: today's sign-ins, login alerts and access changes. */
export function AuditVisual() {
  return (
    <VisualRoot className="w-[27em]">
      <VisualCard>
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
      </VisualCard>
    </VisualRoot>
  );
}
