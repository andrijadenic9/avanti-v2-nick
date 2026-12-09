"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import { ease, springs } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { GripGlyph, ReplayGlyph } from "@/components/icons/ui/glyphs";
import { apps, company, people, type DemoApp, type DemoPerson } from "@/components/mock/demo-data";
import { AppMonogram, Avatar, Chip, MonoLabel } from "@/components/mock/mock-ui";

/* Data --------------------------------------------------------------------- */

type DeptId = "sales" | "it";
type MemberId = "maya" | "david" | "nina" | "tyler" | "emily";

const DEPTS: Record<DeptId, { name: string; lead: DemoPerson; apps: readonly DemoApp[] }> = {
  sales: { name: "Sales", lead: people.rachel, apps: [apps.salesDesk, apps.quotes, apps.workspace] },
  it: {
    name: "IT Operations",
    lead: people.ethan,
    apps: [apps.console, apps.assets, apps.workspace],
  },
};

const MEMBERS: Record<MemberId, DemoPerson> = {
  maya: people.maya,
  david: people.david,
  nina: people.nina,
  tyler: people.tyler,
  emily: people.emily,
};

const INITIAL_ASSIGNMENT: Record<MemberId, DeptId> = {
  maya: "sales",
  david: "sales",
  nina: "sales",
  tyler: "it",
  emily: "it",
};
const INITIAL_ORDER: readonly MemberId[] = ["maya", "david", "nina", "tyler", "emily"];

type Change = {
  id: number;
  member: MemberId;
  from: DeptId;
  to: DeptId;
  granted: readonly DemoApp[];
  revoked: readonly DemoApp[];
  kept: readonly DemoApp[];
};

const other = (dept: DeptId): DeptId => (dept === "sales" ? "it" : "sales");

function diffApps(from: DeptId, to: DeptId) {
  const before = DEPTS[from].apps;
  const after = DEPTS[to].apps;
  return {
    granted: after.filter((app) => !before.includes(app)),
    revoked: before.filter((app) => !after.includes(app)),
    kept: after.filter((app) => before.includes(app)),
  };
}

/* Geometry ----------------------------------------------------------------- */

type Size = { w: number; h: number };
type Target = { x: number; y: number; sx: number; sy: number };

function computeLayout(
  size: Size,
  assignment: Record<MemberId, DeptId>,
  order: readonly MemberId[],
) {
  const compact = size.w < 520;
  const cardW = Math.min(compact ? size.w * 0.44 : 244, size.w * 0.42);
  const cardH = compact ? 52 : 60;
  const leadH = compact ? 48 : 56;
  const colX: Record<DeptId, number> = { sales: size.w * 0.27, it: size.w * 0.73 };
  const root = { x: size.w / 2, y: compact ? 20 : 30 };
  const leadTop = compact ? 58 : 84;
  const memberTop = leadTop + leadH + (compact ? 20 : 30);
  const indent = compact ? 12 : 22;

  const targets = {} as Record<MemberId, Target>;
  for (const dept of ["sales", "it"] as const) {
    const list = order.filter((id) => assignment[id] === dept);
    const available = size.h - 14 - memberTop - cardH;
    const step = list.length > 1 ? Math.min(cardH + 12, available / (list.length - 1)) : 0;
    const leadLeft = colX[dept] - cardW / 2;
    list.forEach((id, k) => {
      targets[id] = {
        x: leadLeft + indent,
        y: memberTop + k * step,
        sx: leadLeft + indent / 2,
        sy: leadTop + leadH,
      };
    });
  }
  return { compact, cardW, cardH, leadH, colX, root, leadTop, targets };
}

type Layout = ReturnType<typeof computeLayout>;

/* Component ---------------------------------------------------------------- */

/**
 * Signature Animation #2 — Live Drag & Drop Org Chart.
 * Drag an employee between departments (or focus a card and press Enter):
 * the bezier connector re-routes to the new team lead, the lead's headcount
 * updates, and the employee's SSO app badges swap to the new team's apps.
 * Purely visual — hardcoded demo data, no backend.
 */
export function OrgChartDemo({ className, title }: { className?: string; /** Replaces the default header title (e.g. a view switcher). */ title?: ReactNode }) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [assignment, setAssignment] = useState(INITIAL_ASSIGNMENT);
  const [order, setOrder] = useState<readonly MemberId[]>(INITIAL_ORDER);
  const [change, setChange] = useState<Change | null>(null);
  const [hoverDept, setHoverDept] = useState<DeptId | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      setSize({ w: Math.round(width), h: Math.round(height) });
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  function move(member: MemberId, to: DeptId) {
    const from = assignment[member];
    setHoverDept(null);
    if (from === to) return;
    setAssignment((current) => ({ ...current, [member]: to }));
    setOrder((current) => [...current.filter((id) => id !== member), member]);
    setChange((previous) => ({
      id: (previous?.id ?? 0) + 1,
      member,
      from,
      to,
      ...diffApps(from, to),
    }));
  }

  function reset() {
    setAssignment(INITIAL_ASSIGNMENT);
    setOrder(INITIAL_ORDER);
    setChange(null);
  }

  const layout = size ? computeLayout(size, assignment, order) : null;
  const counts = {
    sales: order.filter((id) => assignment[id] === "sales").length,
    it: order.filter((id) => assignment[id] === "it").length,
  };

  return (
    <div className={cn("@container flex h-full bg-elevated/40", className)}>
      <div className="relative flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
          {title ?? (
            <span className="flex items-center gap-2 text-[0.75rem] font-semibold">
              Org chart
              <MonoLabel className="hidden @sm:inline">· Live structure</MonoLabel>
            </span>
          )}
          <button
            type="button"
            onClick={reset}
            disabled={!change}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[0.6875rem] font-medium text-fg-2 transition-colors hover:text-fg disabled:opacity-40"
          >
            <ReplayGlyph size={12} /> Reset
          </button>
        </div>

        <div ref={canvasRef} className="relative min-h-0 flex-1 overflow-hidden bg-dots">
          {layout ? (
            <Chart
              layout={layout}
              assignment={assignment}
              counts={counts}
              hoverDept={hoverDept}
              canvasRef={canvasRef}
              size={size}
              showHint={!change}
              onHover={setHoverDept}
              onMove={move}
            />
          ) : null}
        </div>

        <CompactToast change={change} />
      </div>

      <AccessPanel change={change} />

      <p className="sr-only" aria-live="polite">
        {change
          ? `${MEMBERS[change.member].name} moved to ${DEPTS[change.to].name}. Team lead is now ${DEPTS[change.to].lead.name}. ${change.granted.length} apps granted, ${change.revoked.length} revoked.`
          : ""}
      </p>
    </div>
  );
}

function Chart({
  layout,
  assignment,
  counts,
  hoverDept,
  canvasRef,
  size,
  showHint,
  onHover,
  onMove,
}: {
  layout: Layout;
  assignment: Record<MemberId, DeptId>;
  counts: Record<DeptId, number>;
  hoverDept: DeptId | null;
  canvasRef: RefObject<HTMLDivElement | null>;
  size: Size | null;
  showHint: boolean;
  onHover: (dept: DeptId | null) => void;
  onMove: (member: MemberId, to: DeptId) => void;
}) {
  const { root, colX, leadTop, leadH, cardW, compact } = layout;
  const width = size?.w ?? 0;

  return (
    <>
      {/* Root → team lead connectors */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible"
      >
        {(["sales", "it"] as const).map((dept) => (
          <path
            key={dept}
            d={`M${root.x} ${root.y + 12} C ${root.x} ${leadTop - 10}, ${colX[dept]} ${root.y + 24}, ${colX[dept]} ${leadTop}`}
            fill="none"
            strokeWidth={1.5}
            className={cn(
              "transition-[stroke] duration-500",
              hoverDept === dept ? "stroke-brand" : "stroke-line-strong",
            )}
          />
        ))}
      </svg>

      <div
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-elevated px-3 py-1 text-[0.6875rem] font-semibold shadow-elevated"
        style={{ left: root.x, top: root.y }}
      >
        {company.hq}
      </div>

      {(["sales", "it"] as const).map((dept) => (
        <LeadCard
          key={dept}
          dept={dept}
          count={counts[dept]}
          highlighted={hoverDept === dept}
          compact={compact}
          style={{ left: colX[dept] - cardW / 2, top: leadTop, width: cardW, height: leadH }}
        />
      ))}

      {(Object.keys(MEMBERS) as MemberId[]).map((id) => {
        const target = layout.targets[id];
        if (!target) return null;
        return (
          <MemberCard
            key={id}
            id={id}
            dept={assignment[id]}
            target={target}
            layout={layout}
            canvasRef={canvasRef}
            canvasWidth={width}
            hint={showHint && id === "maya"}
            onHover={onHover}
            onMove={onMove}
          />
        );
      })}

      {showHint && !compact ? <DragHint layout={layout} /> : null}
    </>
  );
}

function LeadCard({
  dept,
  count,
  highlighted,
  compact,
  style,
}: {
  dept: DeptId;
  count: number;
  highlighted: boolean;
  compact: boolean;
  style: { left: number; top: number; width: number; height: number };
}) {
  const { lead, name } = DEPTS[dept];
  return (
    <motion.div
      className={cn(
        "absolute z-10 flex items-center rounded-2xl border shadow-elevated transition-[border-color,background-color,box-shadow] duration-300",
        compact ? "gap-1.5 px-2" : "gap-2.5 px-2.5",
        highlighted
          ? "border-brand bg-brand-tint shadow-[0_0_0_4px_var(--color-brand-tint)]"
          : "border-line bg-elevated",
      )}
      style={style}
      animate={{ scale: highlighted ? 1.03 : 1 }}
      transition={springs.snappy}
    >
      <Avatar initials={lead.initials} status={lead.status} tone={2} size={compact ? "xs" : "sm"} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[0.6875rem] font-semibold @md:text-[0.75rem]">
          {lead.name}
        </span>
        <span className="block truncate text-[0.5625rem] text-fg-muted @md:text-[0.625rem]">
          {highlighted ? "Drop to join team" : compact ? name : `Team lead · ${name}`}
        </span>
      </span>
      <span className="relative grid h-6 min-w-6 place-items-center overflow-hidden rounded-full bg-fg/6 px-1.5 text-[0.6875rem] font-semibold tabular-nums">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={count}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={springs.snappy}
          >
            {count}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.div>
  );
}

function MemberCard({
  id,
  dept,
  target,
  layout,
  canvasRef,
  canvasWidth,
  hint,
  onHover,
  onMove,
}: {
  id: MemberId;
  dept: DeptId;
  target: Target;
  layout: Layout;
  canvasRef: RefObject<HTMLDivElement | null>;
  canvasWidth: number;
  hint: boolean;
  onHover: (dept: DeptId | null) => void;
  onMove: (member: MemberId, to: DeptId) => void;
}) {
  const person = MEMBERS[id];
  const reduce = usePrefersReducedMotion();
  const { cardW, cardH, compact } = layout;
  const [dragging, setDragging] = useState(false);

  const x = useMotionValue(target.x);
  const y = useMotionValue(target.y);
  const sx = useMotionValue(target.sx);
  const sy = useMotionValue(target.sy);

  // Glide to the assigned slot whenever the layout changes.
  useEffect(() => {
    const transition = reduce ? { duration: 0 } : springs.soft;
    const controls = [
      animate(x, target.x, transition),
      animate(y, target.y, transition),
      animate(sx, target.sx, transition),
      animate(sy, target.sy, transition),
    ];
    return () => controls.forEach((control) => control.stop());
  }, [target.x, target.y, target.sx, target.sy, reduce, x, y, sx, sy]);

  // The connector follows the card live — while dragging and while gliding.
  const d = useTransform(() => {
    const ex = x.get();
    const ey = y.get() + cardH / 2;
    const ox = sx.get();
    const oy = sy.get();
    return `M${ox} ${oy} C ${ox} ${ey}, ${ox} ${ey}, ${ex} ${ey}`;
  });

  function deptAt(centerX: number): DeptId {
    return centerX < canvasWidth / 2 ? "sales" : "it";
  }

  function handleDrag() {
    onHover(deptAt(x.get() + cardW / 2) === dept ? null : other(dept));
  }

  function handleDragEnd() {
    setDragging(false);
    const to = deptAt(x.get() + cardW / 2);
    if (to === dept) {
      onHover(null);
      animate(x, target.x, springs.soft);
      animate(y, target.y, springs.soft);
    } else {
      onMove(id, to);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onMove(id, other(dept));
    }
  }

  const deptApps = DEPTS[dept].apps;

  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible"
      >
        <motion.path
          d={d}
          fill="none"
          strokeWidth={dragging ? 2 : 1.5}
          strokeDasharray={dragging ? "5 5" : undefined}
          className={cn("transition-[stroke]", dragging ? "stroke-brand" : "stroke-line-strong")}
        />
      </svg>

      <motion.button
        type="button"
        drag
        dragMomentum={false}
        dragElastic={0.1}
        dragConstraints={canvasRef}
        onDragStart={() => setDragging(true)}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        onKeyDown={handleKeyDown}
        whileDrag={{ scale: 1.06, rotate: -1.5 }}
        style={{ x, y, width: cardW, height: cardH }}
        aria-label={`${person.name}, ${DEPTS[dept].name}. Press Enter to move to ${DEPTS[other(dept)].name}.`}
        className={cn(
          "group/member absolute top-0 left-0 flex cursor-grab touch-none flex-col justify-center gap-1 rounded-2xl border bg-elevated px-2.5 text-left shadow-elevated select-none active:cursor-grabbing",
          dragging
            ? "z-30 border-brand shadow-[0_24px_50px_-16px_var(--color-shadow-strong)]"
            : "z-20 border-line hover:border-line-accent",
          !compact && "flex-row items-center gap-2.5",
        )}
      >
        {hint ? (
          <span className="pointer-events-none absolute -inset-1 animate-pulse-soft rounded-[1.15rem] border-2 border-brand/50" />
        ) : null}
        <span className="flex min-w-0 items-center gap-2">
          <Avatar
            initials={person.initials}
            status={person.status}
            size={compact ? "xs" : "sm"}
            tone={0}
          />
          <span className="min-w-0">
            <span className="block truncate text-[0.6875rem] font-semibold @md:text-[0.75rem]">
              {person.name}
            </span>
            <span className="hidden truncate text-[0.625rem] text-fg-muted @md:block">
              {DEPTS[dept].name}
            </span>
          </span>
        </span>
        <span className={cn("flex items-center gap-1", !compact && "ml-auto")}>
          <AnimatePresence mode="popLayout" initial={false}>
            {deptApps.map((app) => (
              <motion.span
                key={app.name}
                layout
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ ...springs.bouncy, delay: 0.15 }}
                title={app.name}
              >
                <AppMonogram
                  label={app.monogram}
                  tone={app === apps.workspace ? "neutral" : "brand"}
                  className={cn(
                    "rounded-md",
                    compact ? "size-4 text-[0.4375rem]" : "size-5 text-[0.5rem]",
                  )}
                />
              </motion.span>
            ))}
          </AnimatePresence>
          {!compact ? (
            <GripGlyph
              size={14}
              className="ml-0.5 text-fg-muted opacity-0 transition-opacity group-hover/member:opacity-100"
            />
          ) : null}
        </span>
      </motion.button>
    </>
  );
}

/** A dashed arc from Sales to IT Operations inviting the first drag. */
function DragHint({ layout }: { layout: Layout }) {
  const from = layout.targets.maya;
  if (!from) return null;
  const sx = from.x + layout.cardW + 10;
  const sy = from.y + layout.cardH / 2;
  const ex = layout.colX.it - layout.cardW / 2 + 6;
  const ey = sy + 4;
  const mx = (sx + ex) / 2;
  return (
    <motion.svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
    >
      <path
        d={`M${sx} ${sy} Q ${mx} ${sy - 46}, ${ex} ${ey}`}
        fill="none"
        className="stroke-brand"
        strokeWidth={1.5}
        strokeDasharray="4 6"
        markerEnd="url(#org-hint-arrow)"
      />
      <defs>
        <marker
          id="org-hint-arrow"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M1 1 9 5 1 9" fill="none" className="stroke-brand" strokeWidth={1.5} />
        </marker>
      </defs>
      <text
        x={mx}
        y={sy - 32}
        textAnchor="middle"
        className="fill-brand font-mono text-[10px] tracking-wider uppercase"
      >
        Drag me
      </text>
    </motion.svg>
  );
}

/** Wide containers: a live "access sync" panel explaining what just happened. */
function AccessPanel({ change }: { change: Change | null }) {
  return (
    <aside className="hidden w-[34%] max-w-80 shrink-0 flex-col border-l border-line bg-elevated/60 @3xl:flex">
      <div className="border-b border-line px-4 py-2.5">
        <span className="text-[0.75rem] font-semibold">Access sync</span>
      </div>
      <div className="relative flex-1 overflow-hidden p-4">
        <AnimatePresence mode="wait" initial={false}>
          {change ? (
            <motion.div
              key={change.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: ease.outExpo }}
              className="flex flex-col gap-3"
            >
              <div className="flex items-center gap-2.5">
                <Avatar initials={MEMBERS[change.member].initials} size="md" tone={0} />
                <span className="min-w-0">
                  <span className="block truncate text-[0.8125rem] font-semibold">
                    {MEMBERS[change.member].name}
                  </span>
                  <span className="block truncate text-[0.6875rem] text-fg-muted">
                    {DEPTS[change.from].name} →{" "}
                    <span className="text-brand">{DEPTS[change.to].name}</span>
                  </span>
                </span>
              </div>
              <Row label="Team lead" delay={0.1}>
                <span className="text-fg-muted line-through">{DEPTS[change.from].lead.name}</span>{" "}
                {DEPTS[change.to].lead.name}
              </Row>
              <Row label="Granted via SSO" delay={0.2}>
                <span className="flex flex-wrap gap-1">
                  {change.granted.map((app) => (
                    <Chip key={app.name} tone="online">
                      + {app.name}
                    </Chip>
                  ))}
                </span>
              </Row>
              <Row label="Revoked" delay={0.3}>
                <span className="flex flex-wrap gap-1">
                  {change.revoked.map((app) => (
                    <Chip key={app.name} tone="absent">
                      − {app.name}
                    </Chip>
                  ))}
                </span>
              </Row>
              <Row label="Unchanged" delay={0.4}>
                {change.kept.map((app) => app.name).join(", ")}
              </Row>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="mt-1 rounded-xl border border-dashed border-line-strong px-3 py-2 text-[0.625rem] text-fg-muted"
              >
                Logged to the audit trail · no tickets, no manual updates
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex h-full flex-col gap-4"
            >
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                  <GripGlyph size={16} />
                </span>
                <p className="text-[0.75rem] leading-relaxed text-fg-2">
                  Move someone to another team. Their manager, hierarchy and app access update
                  together.
                </p>
              </div>
              <div className="mt-auto flex flex-col gap-3">
                <MonoLabel>Access follows the team</MonoLabel>
                {(["sales", "it"] as const).map((dept) => (
                  <div key={dept} className="border-t border-line pt-2.5">
                    <span className="flex items-center justify-between gap-2 text-[0.6875rem]">
                      <span className="font-semibold">{DEPTS[dept].name}</span>
                      <span className="text-fg-muted">{DEPTS[dept].lead.name}</span>
                    </span>
                    <ul className="mt-2 flex flex-col gap-1.5">
                      {DEPTS[dept].apps.map((app) => (
                        <li key={app.name} className="flex items-center gap-2 text-[0.6875rem] text-fg-2">
                          <span className="grid h-4 min-w-6 place-items-center rounded-md bg-brand-tint px-1 font-mono text-[0.5rem] font-semibold text-brand">
                            {app.monogram}
                          </span>
                          {app.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}

function Row({ label, delay, children }: { label: string; delay: number; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4, ease: ease.outExpo }}
      className="border-t border-line pt-2.5"
    >
      <MonoLabel>{label}</MonoLabel>
      <div className="mt-1.5 text-[0.75rem] font-medium">{children}</div>
    </motion.div>
  );
}

/** Narrow containers: a one-line summary toast under the chart. */
function CompactToast({ change }: { change: Change | null }) {
  return (
    <div className="h-10 shrink-0 border-t border-line px-3 @3xl:hidden">
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={change?.id ?? "idle"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          className="flex h-full items-center gap-2 truncate text-[0.6875rem] text-fg-2"
        >
          {change ? (
            <>
              <span className="size-1.5 shrink-0 rounded-full bg-status-online" />
              <span className="truncate">
                {MEMBERS[change.member].name} → {DEPTS[change.to].name} · +{change.granted.length}{" "}
                apps · −{change.revoked.length} apps · logged
              </span>
            </>
          ) : (
            <span className="truncate">
              Drag a card to another team — or focus it and press Enter.
            </span>
          )}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
