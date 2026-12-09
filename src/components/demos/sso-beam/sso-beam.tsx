"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease, springs } from "@/lib/motion";
import { useTicker } from "@/hooks/use-ticker";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { AvantiLogo } from "@/components/icons/avanti-logo";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { apps, people } from "@/components/mock/demo-data";
import { AppMonogram, Avatar, Chip, MonoLabel } from "@/components/mock/mock-ui";

/* --------------------------------------------------------------------------
   Signature Animation #4 — SSO & protocol beam diagram.
   Light pulses travel from Google Workspace sync and the user's SSO + 2FA
   login, through the Avanti Hub core (OAuth 2.0 / OIDC / SAML), out to
   external web apps and internal custom apps. Purely visual: mock data,
   no real authentication.
   -------------------------------------------------------------------------- */

type LinkId = "sync" | "login" | "ext" | "int";
type Focus = "gw" | "login" | "core" | "apps";

type Stage = {
  readonly label: string;
  readonly links: readonly LinkId[];
  readonly focus: Focus;
  /** Core chips to light up during this stage. */
  readonly chips?: readonly string[];
};

const VARIANTS = {
  flow: {
    coreTitle: "Avanti Hub Core",
    chips: ["OAuth 2.0", "OIDC", "SAML"],
    stages: [
      { label: "Users & groups synced from Google Workspace", links: ["sync"], focus: "gw" },
      { label: "Employee signs in once with SSO", links: ["login"], focus: "login" },
      { label: "Second factor verified with 2FA", links: ["login"], focus: "login" },
      {
        label: "Token issued via OAuth 2.0 / OIDC or SAML",
        links: [],
        focus: "core",
        chips: ["OAuth 2.0", "OIDC", "SAML"],
      },
      { label: "Access granted to every authorized app", links: ["ext", "int"], focus: "apps" },
    ],
  },
  architecture: {
    coreTitle: "Avanti Hub",
    chips: ["SSO", "2FA", "RBAC", "Audit"],
    stages: [
      { label: "Google Workspace keeps people & groups in sync", links: ["sync"], focus: "gw" },
      {
        label: "SSO + 2FA verify every login",
        links: ["login"],
        focus: "login",
        chips: ["SSO", "2FA"],
      },
      {
        label: "Role-based access decides what each person can open",
        links: [],
        focus: "core",
        chips: ["RBAC"],
      },
      {
        label: "External & custom apps connect via OAuth 2.0 · OIDC · SAML",
        links: ["ext", "int"],
        focus: "apps",
      },
      {
        label: "Every login and change lands in the audit trail",
        links: ["sync", "login", "ext", "int"],
        focus: "core",
        chips: ["Audit"],
      },
    ],
  },
} as const satisfies Record<string, { coreTitle: string; chips: readonly string[]; stages: readonly Stage[] }>;

export type SsoBeamVariant = keyof typeof VARIANTS;

/* Geometry: one wide and one tall layout, each in its own SVG viewBox. HTML
   nodes are placed at the same coordinates (as percentages), so lines and
   cards stay locked together at any size. Paths run node-center to
   node-center; the opaque cards cover the ends. */
type Point = { x: number; y: number };
type Geometry = {
  w: number;
  h: number;
  nodes: Record<"gw" | "login" | "core" | "ext" | "int", Point>;
  paths: Record<LinkId, string>;
};

const WIDE: Geometry = {
  w: 1000,
  h: 560,
  nodes: {
    gw: { x: 165, y: 150 },
    login: { x: 165, y: 380 },
    core: { x: 500, y: 265 },
    ext: { x: 835, y: 150 },
    int: { x: 835, y: 380 },
  },
  paths: {
    sync: "M165 150 C 340 150, 330 265, 500 265",
    login: "M165 380 C 340 380, 330 265, 500 265",
    ext: "M500 265 C 670 265, 660 150, 835 150",
    int: "M500 265 C 670 265, 660 380, 835 380",
  },
};

const TALL: Geometry = {
  w: 400,
  h: 680,
  nodes: {
    gw: { x: 105, y: 80 },
    login: { x: 295, y: 80 },
    core: { x: 200, y: 315 },
    ext: { x: 105, y: 550 },
    int: { x: 295, y: 550 },
  },
  paths: {
    sync: "M105 80 C 105 215, 200 190, 200 315",
    login: "M295 80 C 295 215, 200 190, 200 315",
    ext: "M200 315 C 200 440, 105 415, 105 550",
    int: "M200 315 C 200 440, 295 415, 295 550",
  },
};

const LINK_IDS: readonly LinkId[] = ["sync", "login", "ext", "int"];
const EXTERNAL = [apps.salesDesk, apps.finance, apps.analytics] as const;
const INTERNAL = [apps.portal, apps.fieldOps, apps.console] as const;

export function SsoBeam({ variant = "flow" }: { variant?: SsoBeamVariant }) {
  const config = VARIANTS[variant];
  const stages: readonly Stage[] = config.stages;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = usePrefersReducedMotion();
  const [pinned, setPinned] = useState<number | null>(null);
  const tick = useTicker(2400, inView && !reduce && pinned === null);

  // Reduced motion: a calm, fully-connected final state.
  const stageIndex = reduce ? stages.length - 1 : (pinned ?? tick % stages.length);
  const stage = stages[stageIndex] ?? config.stages[0];
  const activeLinks = reduce ? LINK_IDS : stage.links;
  const loginStep = stageIndex >= 2 || reduce ? 2 : stageIndex === 1 ? 1 : 0;
  const granted = reduce || stage.focus === "apps" || stageIndex === stages.length - 1;

  const props: DiagramProps = {
    stage,
    activeLinks,
    loginStep,
    granted,
    reduce,
    coreTitle: config.coreTitle,
    chips: config.chips,
  };

  return (
    <div ref={ref} className="@container relative flex h-full flex-col bg-elevated/60">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" aria-hidden="true" />
      <div className="relative min-h-0 flex-1">
        <div className="absolute inset-0 hidden @2xl:block">
          <Diagram geometry={WIDE} size="wide" {...props} />
        </div>
        <div className="absolute inset-0 @2xl:hidden">
          <Diagram geometry={TALL} size="tall" {...props} />
        </div>
      </div>

      {/* Stage rail — click a step to pin it; autoplay resumes on "Auto". */}
      <div className="relative flex shrink-0 items-center gap-3 border-t border-line bg-page/70 px-3 py-2.5 @2xl:px-5">
        <ol className="flex flex-1 items-center gap-1.5">
          {stages.map((item, index) => (
            <li key={item.label} className="flex-1">
              <button
                type="button"
                onClick={() => setPinned(index)}
                aria-label={`Step ${index + 1}: ${item.label}`}
                aria-pressed={index === stageIndex}
                className="group/step block w-full py-2"
              >
                <span className="block h-1 overflow-hidden rounded-full bg-fg/8">
                  <span
                    className={cn(
                      "block h-full origin-left rounded-full bg-brand transition-transform duration-500 ease-out-expo",
                      index <= stageIndex ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </span>
              </button>
            </li>
          ))}
        </ol>
        {pinned !== null ? (
          <button
            type="button"
            onClick={() => setPinned(null)}
            className="shrink-0 rounded-full border border-line px-2.5 py-1 font-mono text-[0.625rem] text-fg-2 uppercase hover:border-line-strong hover:text-fg"
          >
            Auto
          </button>
        ) : null}
      </div>
      <div className="relative shrink-0 bg-page/70 px-3 pb-3 @2xl:px-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={stage.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: ease.outExpo }}
            className="flex items-center gap-2 text-[0.75rem] font-medium text-fg @2xl:text-[0.8125rem]"
          >
            <span className="font-mono text-[0.625rem] text-brand tabular-nums">
              {String(stageIndex + 1).padStart(2, "0")}
            </span>
            {stage.label}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

type DiagramProps = {
  stage: Stage;
  activeLinks: readonly LinkId[];
  loginStep: 0 | 1 | 2;
  granted: boolean;
  reduce: boolean;
  coreTitle: string;
  chips: readonly string[];
};

function Diagram({
  geometry,
  size,
  stage,
  activeLinks,
  loginStep,
  granted,
  reduce,
  coreTitle,
  chips,
}: DiagramProps & { geometry: Geometry; size: "wide" | "tall" }) {
  const { nodes, paths } = geometry;
  const at = (point: Point) =>
    cssVars({ "--x": `${(point.x / geometry.w) * 100}%`, "--y": `${(point.y / geometry.h) * 100}%` });
  const wide = size === "wide";

  return (
    <div className="absolute inset-0">
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${geometry.w} ${geometry.h}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
        fill="none"
      >
        {LINK_IDS.map((id) => {
          const active = activeLinks.includes(id);
          return (
            <g key={id}>
              <path
                d={paths[id]}
                vectorEffect="non-scaling-stroke"
                strokeWidth={1.5}
                strokeDasharray="4 6"
                className={cn(
                  "transition-[stroke] duration-500",
                  active ? "stroke-line-accent" : "stroke-line-strong",
                )}
              />
              {active && !reduce ? (
                <>
                  <path
                    d={paths[id]}
                    pathLength={1}
                    strokeWidth={8}
                    strokeLinecap="round"
                    strokeDasharray="0.14 1.2"
                    className="animate-beam stroke-brand/25"
                    style={cssVars({ "--beam-duration": "1.8s" })}
                  />
                  <path
                    d={paths[id]}
                    pathLength={1}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeDasharray="0.14 1.2"
                    className="animate-beam stroke-brand"
                    style={cssVars({ "--beam-duration": "1.8s" })}
                  />
                </>
              ) : null}
              {active && reduce ? (
                <path
                  d={paths[id]}
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={2}
                  className="stroke-brand/60"
                />
              ) : null}
            </g>
          );
        })}
      </svg>

      {/* Sources ------------------------------------------------------ */}
      <Node style={at(nodes.gw)} active={stage.focus === "gw"} wide={wide}>
        <span className="flex items-center gap-2.5">
          <AppMonogram label="GW" tone="neutral" className={wide ? "" : "size-6 text-[0.5625rem]"} />
          <span className="min-w-0">
            <span className="block truncate text-[0.6875rem] font-semibold @2xl:text-[0.75rem]">
              Google Workspace
            </span>
            <span className="block truncate text-[0.5625rem] text-fg-muted @2xl:text-[0.625rem]">
              Users & groups sync
            </span>
          </span>
        </span>
        {wide ? (
          <span className="mt-2.5 flex items-center justify-between border-t border-line pt-2">
            <MonoLabel>Directory</MonoLabel>
            <Chip tone={stage.focus === "gw" ? "brand" : "neutral"}>
              {stage.focus === "gw" ? "Syncing…" : "In sync"}
            </Chip>
          </span>
        ) : null}
      </Node>

      <Node style={at(nodes.login)} active={stage.focus === "login"} wide={wide}>
        <span className="flex items-center gap-2.5">
          <Avatar initials={people.hannah.initials} size={wide ? "sm" : "xs"} status="online" tone={1} />
          <span className="min-w-0">
            <span className="block truncate text-[0.6875rem] font-semibold @2xl:text-[0.75rem]">
              User login
            </span>
            <span className="block truncate text-[0.5625rem] text-fg-muted @2xl:text-[0.625rem]">
              SSO + 2FA
            </span>
          </span>
        </span>
        <span className="mt-2.5 flex items-center gap-1 border-t border-line pt-2">
          <StepChip done={loginStep >= 1} label="SSO" />
          <StepChip done={loginStep >= 2} label="2FA" />
        </span>
      </Node>

      {/* Core --------------------------------------------------------- */}
      <div
        className="absolute top-(--y) left-(--x) z-10 -translate-1/2"
        style={at(nodes.core)}
      >
        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 size-[15rem] -translate-1/2 rounded-full border border-dashed border-line-accent @2xl:size-[19rem]"
        >
          <span className="absolute inset-0 animate-spin-slow rounded-full">
            <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-brand shadow-brand" />
          </span>
        </span>
        <motion.div
          animate={{ scale: stage.focus === "core" ? 1.04 : 1 }}
          transition={springs.soft}
          className={cn(
            "relative flex w-40 flex-col items-center gap-2 rounded-3xl border bg-elevated px-3 py-4 text-center shadow-elevated transition-[border-color,box-shadow] duration-500 @2xl:w-56 @2xl:px-4 @2xl:py-5",
            stage.focus === "core"
              ? "border-brand shadow-[0_0_0_6px_var(--color-brand-tint)]"
              : "border-line-accent",
          )}
        >
          <AvantiLogo className="size-10 @2xl:size-12" />
          <span className="text-[0.75rem] font-semibold tracking-[-0.01em] @2xl:text-[0.875rem]">
            {coreTitle}
          </span>
          <span className="flex flex-wrap justify-center gap-1">
            {chips.map((chip) => {
              const lit = reduce || (stage.chips?.includes(chip) ?? false);
              return (
                <Chip key={chip} mono tone={lit ? "solid" : "brand"} className="transition-colors duration-300">
                  {chip}
                </Chip>
              );
            })}
          </span>
        </motion.div>
      </div>

      {/* Targets ------------------------------------------------------ */}
      <Node style={at(nodes.ext)} active={stage.focus === "apps"} wide={wide}>
        <AppsNode title="External web apps" list={EXTERNAL} granted={granted} wide={wide} />
      </Node>
      <Node style={at(nodes.int)} active={stage.focus === "apps"} wide={wide}>
        <AppsNode title="Internal & custom apps" list={INTERNAL} granted={granted} wide={wide} />
      </Node>
    </div>
  );
}

function Node({
  style,
  active,
  wide,
  children,
}: {
  style: CSSProperties;
  active: boolean;
  wide: boolean;
  children: ReactNode;
}) {
  return (
    <motion.div
      animate={{ scale: active ? 1.04 : 1 }}
      transition={springs.soft}
      style={style}
      className={cn(
        "absolute top-(--y) left-(--x) z-10 -translate-1/2 rounded-2xl border bg-elevated p-2.5 shadow-elevated transition-[border-color,box-shadow] duration-500",
        wide ? "w-56 p-3" : "w-40",
        active ? "border-brand shadow-[0_0_0_5px_var(--color-brand-tint)]" : "border-line",
      )}
    >
      {children}
    </motion.div>
  );
}

function StepChip({ done, label }: { done: boolean; label: string }) {
  return (
    <Chip tone={done ? "online" : "neutral"} mono className="transition-colors duration-300">
      {done ? <CheckGlyph size={9} /> : null}
      {label}
    </Chip>
  );
}

function AppsNode({
  title,
  list,
  granted,
  wide,
}: {
  title: string;
  list: readonly { name: string; monogram: string }[];
  granted: boolean;
  wide: boolean;
}) {
  return (
    <>
      <span className="flex items-center justify-between gap-2">
        <span className="truncate text-[0.6875rem] font-semibold @2xl:text-[0.75rem]">{title}</span>
        {wide ? (
          <Chip tone={granted ? "online" : "neutral"} className="transition-colors duration-300">
            {granted ? "Granted" : "Locked"}
          </Chip>
        ) : null}
      </span>
      <span className="mt-2.5 flex items-center gap-1.5 border-t border-line pt-2">
        {list.map((app, index) => (
          <motion.span
            key={app.name}
            title={app.name}
            animate={{ scale: granted ? [1, 1.18, 1] : 1, opacity: granted ? 1 : 0.55 }}
            transition={{ duration: 0.5, ease: ease.outExpo, delay: granted ? index * 0.08 : 0 }}
          >
            <AppMonogram
              label={app.monogram}
              tone={granted ? "solid" : "neutral"}
              className={cn("transition-colors duration-300", !wide && "size-6 text-[0.5625rem]")}
            />
          </motion.span>
        ))}
      </span>
    </>
  );
}
