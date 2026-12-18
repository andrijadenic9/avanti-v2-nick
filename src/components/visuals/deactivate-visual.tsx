import { Avatar, VisualCard, VisualRoot } from "./parts";

const apps = ["Google Workspace", "AI ELD", "Slack", "RingCentral"] as const;

/** A user switched off in Avanti Hub, and every connected app follows. */
export function DeactivateVisual() {
  return (
    <VisualRoot className="w-[22em]">
      <VisualCard>
        <div className="flex items-center gap-[0.8em]">
          <Avatar initials="JM" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Jake Miller</p>
            <p className="text-[0.8em] text-ink-2">Dispatch</p>
          </div>
          <span className="flex items-center gap-[0.55em] text-[0.85em] text-ink-2">
            Deactivated
            {/* Switch, off */}
            <span className="flex h-[1.4em] w-[2.35em] items-center rounded-full bg-line p-[0.15em]">
              <span className="size-[1.1em] rounded-full bg-on-accent shadow-[0_0.1em_0.25em_var(--shadow)]" />
            </span>
          </span>
        </div>

        <ul className="mt-[1em] divide-y divide-line border-t border-line">
          {apps.map((app) => (
            <li key={app} className="flex items-center justify-between gap-[1em] py-[0.6em]">
              <span className="text-ink-2">{app}</span>
              <span className="flex items-center gap-[0.4em] text-[0.8em] text-ink-2">
                <svg
                  viewBox="0 0 16 16"
                  className="size-[1.1em] fill-none stroke-current"
                  strokeWidth="1.5"
                >
                  <circle cx="8" cy="8" r="6.25" />
                  <path d="M5.25 8h5.5" strokeLinecap="round" />
                </svg>
                Access removed
              </span>
            </li>
          ))}
        </ul>
      </VisualCard>
    </VisualRoot>
  );
}
