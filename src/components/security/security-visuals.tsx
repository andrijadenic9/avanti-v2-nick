"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion } from "motion/react";
import type { ProtocolKey, SecurityPillarKey } from "@/content/security";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { AvantiLogo } from "@/components/icons/avanti-logo";
import { ArrowRightIcon, CheckGlyph } from "@/components/icons/ui/glyphs";
import { apps, people, workEmail } from "@/components/mock/demo-data";
import { AppMonogram, Chip, MonoLabel } from "@/components/mock/mock-ui";

/* Security pillar micro-visuals ------------------------------------------- */

export function PillarVisual({ pillar }: { pillar: SecurityPillarKey }) {
  const shell =
    "flex min-h-20 flex-col justify-center gap-2 rounded-2xl border border-line bg-page/60 p-3";
  switch (pillar) {
    case "sso":
      return (
        <div className={shell} aria-hidden="true">
          <span className="flex items-center gap-2">
            <Chip tone="solid">1 login</Chip>
            <ArrowRightIcon size={14} className="text-fg-muted" />
            <span className="flex gap-1">
              {[apps.workspace, apps.salesDesk, apps.portal, apps.fieldOps].map((app, index) => (
                <motion.span
                  key={app.name}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 18,
                    delay: 0.2 + index * 0.08,
                  }}
                >
                  <AppMonogram label={app.monogram} className="size-6 text-[0.5rem]" />
                </motion.span>
              ))}
            </span>
          </span>
          <MonoLabel>No repeated sign-ins</MonoLabel>
        </div>
      );
    case "2fa":
      return (
        <div className={shell} aria-hidden="true">
          <span className="flex items-center gap-1">
            {["4", "8", "2", "7", "", ""].map((digit, index) => (
              <span
                key={index}
                className={cn(
                  "grid h-7 w-6 place-items-center rounded-md border font-mono text-[0.6875rem] font-semibold",
                  digit ? "border-line-accent bg-brand-tint text-brand" : "border-line bg-elevated",
                  index === 4 && "border-brand",
                )}
              >
                {digit}
                {index === 4 ? <span className="h-3 w-px animate-pulse-soft bg-brand" /> : null}
              </span>
            ))}
          </span>
          <span className="flex items-center gap-1.5">
            <Chip tone="online">
              <CheckGlyph size={9} /> Second factor required
            </Chip>
          </span>
        </div>
      );
    case "rbac":
      return (
        <div className={shell} aria-hidden="true">
          {[
            { team: "Sales", list: [apps.salesDesk, apps.quotes, apps.workspace] },
            { team: "IT Operations", list: [apps.console, apps.assets, apps.workspace] },
          ].map((row) => (
            <span key={row.team} className="flex items-center gap-2">
              <span className="w-20 truncate text-[0.625rem] font-semibold">{row.team}</span>
              <ArrowRightIcon size={12} className="text-fg-muted" />
              <span className="flex gap-1">
                {row.list.map((app) => (
                  <AppMonogram
                    key={app.name}
                    label={app.monogram}
                    tone={app === apps.workspace ? "neutral" : "brand"}
                    className="size-5 rounded-md text-[0.4375rem]"
                  />
                ))}
              </span>
            </span>
          ))}
        </div>
      );
    case "alerts":
      return (
        <div className={shell} aria-hidden="true">
          <span className="flex items-center gap-2 rounded-xl border border-status-absent/30 bg-status-absent/8 px-2.5 py-2">
            <span className="size-1.5 animate-pulse-soft rounded-full bg-status-absent" />
            <span className="min-w-0 flex-1 truncate text-[0.625rem] font-medium">
              Unusual sign-in attempt · 2FA challenge sent
            </span>
            <span className="font-mono text-[0.5625rem] text-fg-muted">now</span>
          </span>
          <span className="flex items-center gap-2 px-2.5 text-[0.625rem] text-fg-muted">
            <span className="size-1.5 rounded-full bg-status-idle" />
            Role changed · Viewer → Editor
          </span>
        </div>
      );
  }
}

/* Protocol token previews ---------------------------------------------------- */

type Line = { indent?: number; parts: readonly (readonly [kind: "k" | "v" | "p", text: string])[] };

const SNIPPETS: Record<ProtocolKey, { label: string; lines: readonly Line[] }> = {
  oauth: {
    label: "access token response",
    lines: [
      { parts: [["p", "{"]] },
      {
        indent: 1,
        parts: [
          ["k", '"token_type"'],
          ["p", ": "],
          ["v", '"Bearer"'],
          ["p", ","],
        ],
      },
      {
        indent: 1,
        parts: [
          ["k", '"scope"'],
          ["p", ": "],
          ["v", '"apps.read profile"'],
          ["p", ","],
        ],
      },
      {
        indent: 1,
        parts: [
          ["k", '"expires_in"'],
          ["p", ": "],
          ["v", "3600"],
        ],
      },
      { parts: [["p", "}"]] },
    ],
  },
  oidc: {
    label: "id_token claims",
    lines: [
      { parts: [["p", "{"]] },
      {
        indent: 1,
        parts: [
          ["k", '"sub"'],
          ["p", ": "],
          ["v", '"emp_4821"'],
          ["p", ","],
        ],
      },
      {
        indent: 1,
        parts: [
          ["k", '"email"'],
          ["p", ": "],
          ["v", `"${workEmail(people.hannah)}"`],
          ["p", ","],
        ],
      },
      {
        indent: 1,
        parts: [
          ["k", '"amr"'],
          ["p", ": "],
          ["v", '["pwd", "otp"]'],
        ],
      },
      { parts: [["p", "}"]] },
    ],
  },
  saml: {
    label: "assertion",
    lines: [
      {
        parts: [
          ["p", "<"],
          ["k", "saml:Assertion"],
          ["p", ">"],
        ],
      },
      {
        indent: 1,
        parts: [
          ["p", "<"],
          ["k", "saml:Subject"],
          ["p", ">"],
          ["v", workEmail(people.hannah)],
          ["p", "</…>"],
        ],
      },
      {
        indent: 1,
        parts: [
          ["p", "<"],
          ["k", "saml:Attribute"],
          ["p", " Name="],
          ["v", '"team"'],
          ["p", ">"],
        ],
      },
      { indent: 2, parts: [["v", "IT Operations"]] },
      {
        parts: [
          ["p", "</"],
          ["k", "saml:Assertion"],
          ["p", ">"],
        ],
      },
    ],
  },
};

const TOKEN_CLASS = { k: "text-brand", v: "text-fg", p: "text-fg-muted" } as const;

export function ProtocolPreview({ protocol }: { protocol: ProtocolKey }) {
  const snippet = SNIPPETS[protocol];
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-line bg-page/70"
      aria-hidden="true"
    >
      {/* A light sweep travelling across the top edge — the "token" in flight. */}
      <motion.span
        className="absolute top-0 left-0 h-0.5 w-1/3 bg-linear-to-r from-transparent via-brand to-transparent blur-[0.5px]"
        animate={{ x: ["-100%", "300%"] }}
        transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6 }}
      />
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <MonoLabel>{snippet.label}</MonoLabel>
        <span className="size-1.5 animate-pulse-soft rounded-full bg-brand" />
      </div>
      <pre className="overflow-hidden px-3 py-3 font-mono text-[0.6875rem] leading-relaxed">
        {snippet.lines.map((line, index) => (
          <code
            key={index}
            className="block truncate"
            style={cssVars({ "--indent": `${(line.indent ?? 0) * 1.25}rem` })}
          >
            <span className="inline-block w-(--indent)" />
            {line.parts.map(([kind, text], partIndex) => (
              <span key={partIndex} className={TOKEN_CLASS[kind]}>
                {text}
              </span>
            ))}
          </code>
        ))}
      </pre>
    </div>
  );
}

/* Integrations orbit -------------------------------------------------------- */

const EXTERNAL = [apps.salesDesk, apps.finance, apps.analytics, apps.assets] as const;
const INTERNAL = [apps.portal, apps.fieldOps, apps.console, apps.docs] as const;
/** External and internal apps alternate around the ring. */
const RING = EXTERNAL.flatMap((app, index) => {
  const internal = INTERNAL[index];
  const external = { app, kind: "external" as const };
  return internal ? [external, { app: internal, kind: "internal" as const }] : [external];
});

function polar(index: number, count: number, offsetDeg = 0): CSSProperties {
  const angle = ((index / count) * 360 + offsetDeg) * (Math.PI / 180);
  return cssVars({
    "--px": `${50 + 50 * Math.sin(angle)}%`,
    "--py": `${50 - 50 * Math.cos(angle)}%`,
  });
}

/**
 * Hub-and-spoke integration map: Google Workspace syncs into the core,
 * external web apps and internal/custom apps orbit around it. CSS-only
 * rotation (paused under reduced motion); labels counter-rotate upright.
 */
export function IntegrationsOrbit() {
  return (
    <div className="@container relative flex h-full flex-col items-center justify-center gap-4 bg-elevated/50 p-4">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" aria-hidden="true" />
      <div
        className="relative aspect-square w-full max-w-[min(100%,28rem)] @2xl:max-w-[30rem]"
        aria-hidden="true"
      >
        {/* Outer ring: apps */}
        <div
          className="absolute inset-[6%] animate-spin-slow rounded-full border border-dashed border-line-strong"
          style={cssVars({ "--spin-duration": "90s" })}
        >
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 size-full overflow-visible"
            fill="none"
          >
            {RING.map((_, index) => {
              const angle = ((index / RING.length) * 360 * Math.PI) / 180;
              const x = 50 + 50 * Math.sin(angle);
              const y = 50 - 50 * Math.cos(angle);
              return (
                <g key={index}>
                  <path
                    d={`M50 50 L${x} ${y}`}
                    strokeWidth={0.3}
                    strokeDasharray="1 1.6"
                    className="stroke-line-strong"
                  />
                  {index % 3 === 0 ? (
                    <path
                      d={`M50 50 L${x} ${y}`}
                      pathLength={1}
                      strokeWidth={0.6}
                      strokeLinecap="round"
                      strokeDasharray="0.08 1.2"
                      className="animate-beam stroke-brand"
                      style={cssVars({ "--beam-duration": `${2.2 + index * 0.25}s` })}
                    />
                  ) : null}
                </g>
              );
            })}
          </svg>
          {RING.map(({ app, kind }, index) => (
            <span
              key={app.name}
              className="absolute top-(--py) left-(--px) -translate-1/2"
              style={polar(index, RING.length)}
            >
              <span
                className="flex animate-spin-slow flex-col items-center gap-1 [animation-direction:reverse]"
                style={cssVars({ "--spin-duration": "90s" })}
              >
                <AppMonogram
                  label={app.monogram}
                  tone={kind === "external" ? "brand" : "neutral"}
                  className={cn(
                    "size-9 rounded-xl text-[0.625rem] shadow-elevated @2xl:size-11",
                    kind === "internal" && "border border-dashed border-line-strong bg-elevated",
                  )}
                />
              </span>
            </span>
          ))}
        </div>

        {/* Inner ring: Google Workspace sync */}
        <div className="absolute inset-[30%] rounded-full border border-line-accent">
          <span className="absolute top-0 left-1/2 -translate-1/2">
            <span className="flex items-center gap-1.5 rounded-full border border-line bg-elevated py-1 pr-2.5 pl-1 shadow-elevated">
              <AppMonogram
                label="GW"
                tone="neutral"
                className="size-6 rounded-full text-[0.5rem]"
              />
              <span className="text-[0.625rem] font-semibold whitespace-nowrap">
                Google Workspace sync
              </span>
            </span>
          </span>
        </div>

        {/* Core */}
        <div className="absolute top-1/2 left-1/2 -translate-1/2">
          <span className="relative grid size-20 place-items-center rounded-3xl border border-line-accent bg-elevated shadow-glow @2xl:size-24">
            <span className="absolute inset-0 animate-ping rounded-3xl border border-brand/40 [animation-duration:2.6s] motion-reduce:animate-none" />
            <AvantiLogo className="size-11 @2xl:size-13" />
          </span>
        </div>
      </div>

      <div className="relative flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[0.6875rem] text-fg-2">
        <Legend swatch={<AppMonogram label="" className="size-3 rounded" />}>
          External web apps
        </Legend>
        <Legend
          swatch={
            <span className="size-3 rounded border border-dashed border-line-strong bg-elevated" />
          }
        >
          Internal & custom apps
        </Legend>
        <Legend swatch={<span className="size-3 rounded-full border border-line-accent" />}>
          OAuth 2.0 · OIDC · SAML
        </Legend>
      </div>
    </div>
  );
}

function Legend({ swatch, children }: { swatch: ReactNode; children: ReactNode }) {
  return (
    <span className="flex items-center gap-1.5">
      {swatch}
      {children}
    </span>
  );
}
