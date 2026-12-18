import { Avatar, Chip, StatusLabel, VisualCard, VisualRoot } from "./parts";

const departments = ["Dispatch 6", "Safety 3", "Accounting 2"] as const;

const shift = [
  { initials: "ML", name: "Maria Lopez", team: "Dispatch", status: "on", label: "On duty" },
  { initials: "AK", name: "Aisha Khan", team: "Safety", status: "on", label: "On duty" },
  { initials: "TR", name: "Tanya Reed", team: "Dispatch", status: "late", label: "Late · 12 min" },
  { initials: "KN", name: "Kevin Nguyen", team: "Accounting", status: "off", label: "Time off" },
] as const;

/** Today's shift: who is on duty, who is late, who is off. */
export function TeamVisual() {
  return (
    <VisualRoot className="w-[24em]">
      <VisualCard>
        <div className="flex items-baseline justify-between gap-[1em]">
          <span className="font-semibold">Day shift</span>
          <span className="text-[0.8em] text-ink-2 tabular-nums">7:00 AM – 3:00 PM</span>
        </div>
        <div className="mt-[0.6em] flex flex-wrap gap-[0.4em]">
          {departments.map((department) => (
            <Chip key={department}>{department}</Chip>
          ))}
        </div>

        <ul className="mt-[0.8em] divide-y divide-line border-t border-line">
          {shift.map((person) => (
            <li key={person.name} className="flex items-center gap-[0.75em] py-[0.5em]">
              <Avatar initials={person.initials} />
              <span className="min-w-0 flex-1">
                <span className="block text-[0.95em] font-medium">{person.name}</span>
                <span className="block text-[0.78em] text-ink-2">{person.team}</span>
              </span>
              <StatusLabel status={person.status}>{person.label}</StatusLabel>
            </li>
          ))}
        </ul>
      </VisualCard>
    </VisualRoot>
  );
}
