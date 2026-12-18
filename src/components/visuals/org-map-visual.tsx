import type { CSSProperties, ReactNode } from "react";
import { apps, type AppId } from "@/config/apps";
import { AvantiLogo } from "@/components/icons/avanti-logo";
import { AppIcon } from "@/components/ui/app-icon";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";

/* ==========================================================================
   Home hero visual: a simplified Avanti Hub org map.
   --------------------------------------------------------------------------
   Built from the real app (Org map, Teams, Overview), stripped down to one
   calm scene: Operations above Dispatch, Safety and Accounting, who is
   online, and the apps each team signs in to. Invented sample data.

   Sizing: everything is in `em` off the root's font-size, which is a share
   of the slot's width (cqw). The slot is always 16:10, so the scene fills
   it like an image. Three tiers (container width):
     < 40rem   phone   32 × 20 em   top bar + compact tree
     40–60rem  tablet  64 × 40 em   top bar + tree (2 people) + bottom pill
     ≥ 60rem   desktop 72 × 45 em   + rail, 3 people per card
   Motion: CSS only (globals.css §3): the cards fade up, the connectors draw
   on, then a light pulse travels down each connector. Off for reduced motion.
   Server component: no JavaScript is shipped for it.
   ========================================================================== */

type Person = { initials: string; name: string; role: string };
type Department = {
  name: string;
  online: number;
  people: readonly [Person, Person, Person];
  apps: readonly [AppId, AppId, AppId];
};

const COMPANY = { name: "Midwest Freight", initials: "MF" } as const;
const LEAD: Person = { initials: "DO", name: "Daniel Ortiz", role: "Operations manager" };

const DEPARTMENTS: readonly [Department, Department, Department] = [
  {
    name: "Dispatch",
    online: 8,
    people: [
      { initials: "ML", name: "Maria Lopez", role: "Lead dispatcher" },
      { initials: "OH", name: "Omar Haddad", role: "Dispatcher" },
      { initials: "JP", name: "Jenna Price", role: "Dispatcher" },
    ],
    apps: ["aiEld", "ringcentral", "hubspot"],
  },
  {
    name: "Safety",
    online: 5,
    people: [
      { initials: "AK", name: "Aisha Khan", role: "Safety manager" },
      { initials: "LM", name: "Luis Moreno", role: "Compliance" },
      { initials: "GK", name: "Grace Kim", role: "Safety analyst" },
    ],
    apps: ["aiEld", "docusign", "slack"],
  },
  {
    name: "Accounting",
    online: 4,
    people: [
      { initials: "KN", name: "Kevin Nguyen", role: "Accounting lead" },
      { initials: "PS", name: "Priya Shah", role: "Billing" },
      { initials: "BF", name: "Ben Foster", role: "Payroll" },
    ],
    apps: ["totalIfta", "googleWorkspace", "docusign"],
  },
];

/** Everyone online: the lead plus each department (18). */
const ONLINE = 1 + DEPARTMENTS.reduce((sum, department) => sum + department.online, 0);

/* --------------------------------------------------------------------------
   Tree geometry (em). The connectors live in one SVG whose viewBox is the
   same box ×10, so lines and cards stay locked together at any size.
   -------------------------------------------------------------------------- */

type Layout = {
  /** Width of each department card and the gap between cards. */
  cardW: number;
  gap: number;
  /** Size of the Operations node. */
  topW: number;
  topH: number;
  /** Vertical room for the connectors, between the node and the cards. */
  band: number;
  /** Length of the travelling pulse. */
  dash: number;
};

/** How far each connector tucks under the node and the cards (em). */
const TUCK = 1;
/** When the first pulse leaves, and the extra delay for the outer two (s). */
const BEAM_START = 2;
const BEAM_STAGGER = 0.2;

type Link = { d: string; length: number; delay: number };

function cubicLength(points: readonly (readonly [number, number])[]): number {
  const [p0, p1, p2, p3] = points as [
    readonly [number, number],
    readonly [number, number],
    readonly [number, number],
    readonly [number, number],
  ];
  let length = 0;
  let previous = p0;
  for (let i = 1; i <= 48; i += 1) {
    const t = i / 48;
    const u = 1 - t;
    const point = [0, 1].map(
      (axis) =>
        u * u * u * p0[axis]! +
        3 * u * u * t * p1[axis]! +
        3 * u * t * t * p2[axis]! +
        t * t * t * p3[axis]!,
    ) as [number, number];
    length += Math.hypot(point[0] - previous[0], point[1] - previous[1]);
    previous = point;
  }
  return length;
}

function treeGeometry(layout: Layout) {
  const width = layout.cardW * 3 + layout.gap * 2;
  const height = layout.band + TUCK * 2;
  const x0 = (width / 2) * 10;
  const h = height * 10;
  const links: Link[] = [0, 1, 2].map((index) => {
    const x = (layout.cardW / 2 + index * (layout.cardW + layout.gap)) * 10;
    const points = [
      [x0, 0],
      [x0, h / 2],
      [x, h / 2],
      [x, h],
    ] as const;
    const round = (value: number) => Math.round(value * 10) / 10;
    return {
      d: `M${round(x0)} 0C${round(x0)} ${round(h / 2)} ${round(x)} ${round(h / 2)} ${round(x)} ${round(h)}`,
      length: round(cubicLength(points)),
      delay: index === 1 ? 0 : BEAM_STAGGER,
    };
  });
  return { ...layout, width, height, links };
}

type Geometry = ReturnType<typeof treeGeometry>;

const FULL = treeGeometry({ cardW: 15, gap: 2.5, topW: 18, topH: 6.6, band: 7, dash: 2.4 });
const COMPACT = treeGeometry({ cardW: 9, gap: 0.9, topW: 13, topH: 2.7, band: 2.4, dash: 1.5 });

const em = (value: number) => `${value}em`;
/** Centers a tree in the sheet (both trees share the spot). */
const CENTER = "absolute top-1/2 left-1/2 -translate-1/2";
const fadeDelay = (ms: number) => cssVars({ "--fade-delay": `${ms}ms` });

/* --------------------------------------------------------------------------
   Scene
   -------------------------------------------------------------------------- */

export function OrgMapVisual() {
  return (
    <div className="flex size-full flex-col gap-[0.5em] p-[0.7em] text-[3.125cqw] leading-[1.3] tracking-[-0.01em] text-ink text-left select-none @min-[40rem]:gap-[0.9em] @min-[40rem]:p-[1em] @min-[40rem]:text-[1.5625cqw] @min-[60rem]:p-[1.25em] @min-[60rem]:text-[1.3889cqw]">
      <TopBar />

      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[1.1em] bg-tile @min-[40rem]:rounded-[1.5em]">
        <Rail />
        {/* Both trees stay rendered, centered in the area right of the rail;
            the tier only flips `visibility`. Toggling `display` would restart
            their entrance animations whenever the page re-lays out. */}
        <div className="absolute inset-0 @min-[60rem]:left-[4.5em]">
          <FullTree className={cn(CENTER, "invisible @min-[40rem]:visible")} />
          <CompactTree className={cn(CENTER, "@min-[40rem]:invisible")} />
        </div>
      </div>

      <BottomPill />
    </div>
  );
}

function TopBar() {
  return (
    <div className="flex h-[2.4em] shrink-0 items-center gap-[0.6em]">
      <AvantiLogo className="size-[2.4em]" />

      <span className="flex h-full items-center gap-[0.5em] rounded-full bg-tile pr-[0.8em] pl-[0.3em]">
        <span className="grid size-[1.8em] place-items-center rounded-full bg-panel">
          <span className="text-[0.66em] font-semibold text-ink-2">{COMPANY.initials}</span>
        </span>
        <span className="text-[0.92em] font-semibold tracking-[-0.015em] whitespace-nowrap">
          {COMPANY.name}
        </span>
        <Glyph className="size-[0.85em] text-ink-2">
          <path d="m6 9 6 6 6-6" />
        </Glyph>
      </span>

      <span className="ml-[0.3em] flex items-center gap-[0.45em] text-[0.92em] whitespace-nowrap">
        <span className="hidden text-ink-2 @min-[40rem]:inline">Home</span>
        <span className="hidden text-ink-2 @min-[40rem]:inline">›</span>
        <span className="font-medium">Org map</span>
      </span>

      <span className="ml-auto flex h-full items-center gap-[0.5em] rounded-full bg-tile px-[0.9em]">
        <span className="live-dot size-[0.55em] rounded-full bg-positive" />
        <span className="text-[0.88em] font-medium whitespace-nowrap tabular-nums">
          {ONLINE} online
        </span>
      </span>
    </div>
  );
}

/** The slim left rail: 5 icons, Org map active. Desktop tier only. */
function Rail() {
  const items: readonly { key: string; active?: boolean; icon: ReactNode }[] = [
    { key: "overview", icon: <path d="M4 11.2 12 4.8l8 6.4V19a1 1 0 0 1-1 1h-4.5v-5.2h-5V20H5a1 1 0 0 1-1-1z" /> },
    {
      key: "org-map",
      active: true,
      icon: (
        <>
          <rect x="9" y="3.5" width="6" height="5" rx="1.3" />
          <rect x="3.5" y="15.5" width="6" height="5" rx="1.3" />
          <rect x="14.5" y="15.5" width="6" height="5" rx="1.3" />
          <path d="M12 8.5V12M6.5 15.5V13.5A1.5 1.5 0 0 1 8 12h8a1.5 1.5 0 0 1 1.5 1.5v2" />
        </>
      ),
    },
    {
      key: "people",
      icon: (
        <>
          <circle cx="9" cy="8.5" r="3.5" />
          <path d="M3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5M15.5 5.2a3.3 3.3 0 0 1 0 6.6M17.5 14.8c1.9.7 3.2 2.5 3.5 5.2" />
        </>
      ),
    },
    {
      key: "apps",
      icon: (
        <>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
        </>
      ),
    },
    {
      key: "settings",
      icon: (
        <>
          <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
          <circle cx="15" cy="7" r="2" />
          <circle cx="9" cy="17" r="2" />
        </>
      ),
    },
  ];

  return (
    <div className="absolute top-1/2 left-[1.2em] hidden -translate-y-1/2 flex-col items-center gap-[0.5em] rounded-full bg-panel p-[0.45em] @min-[60rem]:flex">
      {items.map((item) => (
        <span
          key={item.key}
          className={cn(
            "grid size-[2.3em] place-items-center rounded-full",
            item.active ? "bg-ink text-canvas" : "text-ink-2",
          )}
        >
          <Glyph className="size-[1.2em]">{item.icon}</Glyph>
        </span>
      ))}
    </div>
  );
}

/** The floating view switcher: Org map · Overview · Apps. Tablet and up. */
function BottomPill() {
  const views = ["Org map", "Overview", "Apps"] as const;
  return (
    <div className="hidden shrink-0 items-center gap-[0.2em] self-center rounded-full bg-tile p-[0.3em] @min-[40rem]:flex">
      {views.map((view, index) => (
        <span
          key={view}
          className={cn(
            "rounded-full px-[1.1em] py-[0.4em] text-[0.9em] font-medium",
            index === 0 ? "bg-ink text-canvas" : "text-ink-2",
          )}
        >
          {view}
        </span>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Trees
   -------------------------------------------------------------------------- */

/** Tablet and desktop: Operations with its lead, three full department cards. */
function FullTree({ className }: { className?: string }) {
  const g = FULL;
  return (
    <div className={cn("relative", className)} style={{ width: em(g.width) }}>
      <Connectors geometry={g} />

      <div
        className="fade-up relative z-10 mx-auto flex flex-col justify-center rounded-[1.1em] bg-panel px-[1.1em]"
        style={{ width: em(g.topW), height: em(g.topH), ...fadeDelay(400) }}
      >
        <div className="flex items-baseline justify-between gap-[1em]">
          <span className="text-[1.05em] font-semibold tracking-[-0.02em]">Operations</span>
          <span className="text-[0.82em] text-ink-2">3 departments</span>
        </div>
        <div className="mt-[0.75em]">
          <PersonRow person={LEAD} />
        </div>
      </div>

      <ul
        className="relative z-10 grid grid-cols-3"
        style={{ columnGap: em(g.gap), marginTop: em(g.band) }}
      >
        {DEPARTMENTS.map((department, index) => (
          <li
            key={department.name}
            className="fade-up rounded-[1.1em] bg-panel p-[1em]"
            style={fadeDelay(650 + index * 80)}
          >
            <div className="flex items-baseline justify-between gap-[0.6em]">
              <span className="text-[1.05em] font-semibold tracking-[-0.02em]">
                {department.name}
              </span>
              <OnlineCount count={department.online} />
            </div>

            <ul className="mt-[0.75em] flex flex-col gap-[0.55em]">
              {department.people.map((person, row) => (
                // The third person shows on desktop only, so the tablet
                // tier keeps generous room around the connectors.
                <li key={person.name} className={row === 2 ? "hidden @min-[60rem]:block" : ""}>
                  <PersonRow person={person} />
                </li>
              ))}
            </ul>

            <div className="mt-[0.85em] flex gap-[0.4em] border-t border-line pt-[0.85em]">
              {department.apps.map((id) => (
                <AppIcon key={id} app={apps[id]} className="size-[1.75em]" />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Phones: the same tree, with avatars in place of name rows. */
function CompactTree({ className }: { className?: string }) {
  const g = COMPACT;
  return (
    <div className={cn("relative", className)} style={{ width: em(g.width) }}>
      <Connectors geometry={g} />

      <div
        className="fade-up relative z-10 mx-auto flex items-center gap-[0.55em] rounded-[0.9em] bg-panel px-[0.75em]"
        style={{ width: em(g.topW), height: em(g.topH), ...fadeDelay(400) }}
      >
        <Avatar initials={LEAD.initials} />
        <span className="min-w-0 leading-[1.2]">
          <span className="block font-semibold tracking-[-0.02em]">Operations</span>
          <span className="block truncate text-[0.9em] text-ink-2">{LEAD.name}</span>
        </span>
      </div>

      <ul
        className="relative z-10 grid grid-cols-3"
        style={{ columnGap: em(g.gap), marginTop: em(g.band) }}
      >
        {DEPARTMENTS.map((department, index) => (
          <li
            key={department.name}
            className="fade-up rounded-[0.9em] bg-panel p-[0.7em] leading-[1.2]"
            style={fadeDelay(650 + index * 80)}
          >
            <span className="block truncate font-semibold tracking-[-0.02em]">
              {department.name}
            </span>
            <span className="mt-[0.15em] block">
              <OnlineCount count={department.online} />
            </span>
            <span className="mt-[0.55em] flex gap-[0.25em]">
              {department.people.map((person) => (
                <Avatar key={person.name} initials={person.initials} size="small" />
              ))}
            </span>
            <span className="mt-[0.5em] flex gap-[0.3em]">
              {department.apps.map((id) => (
                <AppIcon key={id} app={apps[id]} className="size-[1.5em]" />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The curved lines from Operations to each department, with a pulse on each.
 * Each line starts under the node and ends under its card (TUCK), so the
 * pulse enters and leaves out of sight.
 */
function Connectors({ geometry: g }: { geometry: Geometry }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${g.width * 10} ${g.height * 10}`}
      fill="none"
      className="pointer-events-none absolute left-0 overflow-visible"
      style={{ top: em(g.topH - TUCK), width: em(g.width), height: em(g.height) }}
    >
      {g.links.map((link) => {
        // In px (= viewBox units here): with unitless values Chrome steps
        // the dash offset instead of easing it.
        const beam: CSSProperties = cssVars({
          "--len": `${link.length}px`,
          "--dash": `${g.dash * 10}px`,
          "--beam-delay": `${BEAM_START + link.delay}s`,
        });
        return (
          <g key={link.d}>
            <path d={link.d} pathLength={1} strokeWidth={1.1} className="org-draw stroke-line" />
            <path
              d={link.d}
              strokeWidth={7}
              strokeLinecap="round"
              className="org-beam stroke-accent/20"
              style={beam}
            />
            <path
              d={link.d}
              strokeWidth={2.2}
              strokeLinecap="round"
              className="org-beam stroke-accent"
              style={beam}
            />
          </g>
        );
      })}
    </svg>
  );
}

/* --------------------------------------------------------------------------
   Small parts
   -------------------------------------------------------------------------- */

function PersonRow({ person }: { person: Person }) {
  return (
    <span className="flex items-center gap-[0.65em]">
      <Avatar initials={person.initials} />
      <span className="min-w-0 leading-[1.25]">
        <span className="block truncate text-[0.9em] font-medium">{person.name}</span>
        <span className="block truncate text-[0.8em] text-ink-2">{person.role}</span>
      </span>
    </span>
  );
}

/** Initials on the card's opposite color, with a green "online" dot. */
function Avatar({ initials, size = "regular" }: { initials: string; size?: "regular" | "small" }) {
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center rounded-full bg-tile",
        size === "regular" ? "size-[2.1em]" : "size-[1.8em]",
      )}
    >
      <span className="text-[0.7em] font-semibold tracking-normal text-ink-2">{initials}</span>
      <span className="absolute -right-[0.04em] -bottom-[0.04em] size-[0.55em] rounded-full bg-positive ring-[0.14em] ring-panel" />
    </span>
  );
}

function OnlineCount({ count }: { count: number }) {
  return (
    <span className="inline-flex items-center gap-[0.4em] text-[0.85em] whitespace-nowrap text-ink-2 tabular-nums">
      <span className="size-[0.5em] rounded-full bg-positive" />
      {count} online
    </span>
  );
}

/** 24 × 24 stroke icon in currentColor. */
function Glyph({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", className)}
    >
      {children}
    </svg>
  );
}
