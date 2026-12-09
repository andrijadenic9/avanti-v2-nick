"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { people as cast } from "@/components/mock/demo-data";
import { AvantiLogo } from "@/components/icons/avanti-logo";
import { Logo } from "@/components/icons/logo";
import {
  AccessIcon,
  ActivityIcon,
  AppsIcon,
  PeopleIcon,
  ReportsIcon,
  WorkforceIcon,
} from "@/components/icons/pillars/pillar-icons";
import { CheckIcon } from "@/components/icons/ui/check-icon";
import { ArrowRightIcon, ChevronDownIcon } from "@/components/icons/ui/glyphs";
import { MenuToggleIcon } from "@/components/icons/ui/menu-toggle-icon";
import { MediaSlot } from "@/components/media/media-slot";
import { Magnetic } from "@/components/motion/magnetic";
import { RevealText } from "@/components/motion/reveal-text";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const SWATCHES = [
  { name: "brand", className: "bg-brand" },
  { name: "brand-hover", className: "bg-brand-hover" },
  { name: "brand-secondary", className: "bg-brand-secondary" },
  { name: "brand-tint", className: "bg-brand-tint" },
  { name: "brand-glow", className: "bg-brand-glow" },
  { name: "page", className: "bg-page" },
  { name: "elevated", className: "bg-elevated" },
  { name: "glass", className: "bg-glass" },
  { name: "glass-subtle", className: "bg-glass-subtle" },
  { name: "fg", className: "bg-fg" },
  { name: "fg-2", className: "bg-fg-2" },
  { name: "fg-muted", className: "bg-fg-muted" },
  { name: "line", className: "bg-line" },
  { name: "line-strong", className: "bg-line-strong" },
  { name: "line-accent", className: "bg-line-accent" },
  { name: "status-online", className: "bg-status-online" },
  { name: "status-idle", className: "bg-status-idle" },
  { name: "status-offline", className: "bg-status-offline" },
  { name: "status-absent", className: "bg-status-absent" },
  { name: "mesh-1", className: "bg-mesh-1" },
  { name: "mesh-2", className: "bg-mesh-2" },
  { name: "mesh-3", className: "bg-mesh-3" },
] as const;

const PILLARS = [
  { name: "People & Org", Icon: PeopleIcon },
  { name: "Access · SSO & 2FA", Icon: AccessIcon },
  { name: "Apps & Adoption", Icon: AppsIcon },
  { name: "Workforce", Icon: WorkforceIcon },
  { name: "Activity", Icon: ActivityIcon },
  { name: "Reports", Icon: ReportsIcon },
] as const;

function Block({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-20 border-t border-line pt-10">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 className="text-display-md font-semibold text-fg">{title}</h2>
        {description ? <p className="max-w-md text-fg-2">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** Small code-built mockup used to demo <MediaSlot/>'s fallback mode. */
function TeamSnapshotMock() {
  const people = [
    { name: cast.maya.name, role: `Sales · ${cast.maya.role}`, dot: "bg-status-online", state: "Online" },
    { name: cast.tyler.name, role: `IT · ${cast.tyler.role}`, dot: "bg-status-idle", state: "Idle" },
    { name: cast.hannah.name, role: cast.hannah.role, dot: "bg-status-absent", state: "On leave" },
  ];
  return (
    <div className="flex h-full flex-col gap-4 bg-elevated/60 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <p className="font-mono text-eyebrow text-fg-muted uppercase">Team snapshot</p>
        <span className="rounded-full bg-brand-tint px-2.5 py-1 font-mono text-[0.6875rem] text-brand">
          Live
        </span>
      </div>
      <ul className="flex flex-1 flex-col gap-2">
        {people.map((person) => (
          <li
            key={person.name}
            className="flex items-center gap-3 rounded-xl border border-line bg-page/60 px-3 py-2.5 transition-colors hover:border-line-accent"
          >
            <span className="grid size-8 place-items-center rounded-full bg-brand-tint text-xs font-semibold text-brand">
              {person.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-fg">{person.name}</span>
              <span className="block truncate text-xs text-fg-muted">{person.role}</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs text-fg-2">
              <span className={cn("size-2 rounded-full", person.dot)} />
              {person.state}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {["Google Workspace", "Internal App", "Web App"].map((app) => (
          <span
            key={app}
            className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.6875rem] text-fg-2"
          >
            SSO · {app}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Playground() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="pt-36 pb-12">
      <Container>
        <p className="font-mono text-eyebrow text-brand uppercase">Dev only · Phase 1</p>
        <RevealText
          as="h1"
          trigger="mount"
          text="Design system *playground*"
          className="mt-6 text-display-xl font-semibold text-fg"
        />
        <p className="mt-6 max-w-2xl text-lg text-fg-2">
          Every primitive built in Phase 1, in one place. Flip the theme (navbar or below) to verify
          both palettes. This route 404s in production builds.
        </p>
        <div className="mt-8">
          <ThemeToggle />
        </div>

        <Block
          title="Color tokens"
          description="Every value comes from src/styles/theme.css — Tailwind's default palette is disabled."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SWATCHES.map((swatch) => (
              <div key={swatch.name} className="overflow-hidden rounded-2xl border border-line">
                <div className={cn("h-16 border-b border-line", swatch.className)} />
                <p className="bg-elevated px-3 py-2 font-mono text-[0.6875rem] text-fg-2">
                  {swatch.name}
                </p>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Typography" description="Geist · Geist Mono · Instrument Serif italic accents.">
          <div className="space-y-6">
            <p className="text-display-2xl font-semibold text-fg">
              Total <span className="font-display font-normal text-brand italic">control.</span>
            </p>
            <p className="text-display-lg font-semibold text-fg">One connected workspace.</p>
            <p className="text-display-md font-semibold text-fg-2">
              People, access, and operations.
            </p>
            <p className="max-w-2xl text-lg text-fg-2">
              Body copy — teams don&apos;t need manual timers. Work happens, activity is captured,
              reports happen automatically.
            </p>
            <p className="font-mono text-eyebrow text-fg-muted uppercase">
              OAuth 2.0 · OpenID Connect · SAML · 2FA
            </p>
          </div>
        </Block>

        <Block title="Buttons" description="Primary CTAs are magnetic on fine pointers.">
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic>
              <ButtonLink href="/get-started" size="lg" withArrow>
                Get Started Free
              </ButtonLink>
            </Magnetic>
            <ButtonLink href="/platform" variant="secondary" size="lg" withArrow>
              Explore the Platform
            </ButtonLink>
            <Button variant="ghost" size="lg">
              Ghost button
            </Button>
            <Button size="sm">Small</Button>
            <Button size="md" variant="secondary">
              Medium
            </Button>
            <Button disabled>Disabled</Button>
          </div>
        </Block>

        <Block title="Brand" description="Hover the emblem — three nodes converge into the hub.">
          <div className="flex flex-wrap items-center gap-12">
            <AvantiLogo animated className="size-32" />
            <Logo />
          </div>
        </Block>

        <Block
          title="Animated icons"
          description="Bespoke SVGs: hover to replay. Bottom row: loop, in-view and UI glyphs."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PILLARS.map(({ name, Icon }) => (
              <div
                key={name}
                className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-glass-subtle px-4 py-6"
              >
                <Icon size={40} className="text-fg" />
                <span className="text-center text-xs text-fg-2">{name}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-8 text-fg">
            <ActivityIcon trigger="loop" size={36} title="Live activity (loop)" />
            <CheckIcon trigger="inView" size={36} className="text-status-online" />
            <ReportsIcon trigger="inView" size={36} />
            <ArrowRightIcon size={28} />
            <ChevronDownIcon size={28} />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close demo menu" : "Open demo menu"}
              className="grid size-11 place-items-center rounded-full border border-line"
            >
              <MenuToggleIcon open={menuOpen} className="size-6" />
            </button>
          </div>
        </Block>

        <Block
          title="Spotlight bento"
          description="Cursor-following border glow; hovering a card animates its icon."
        >
          <div className="grid gap-4 md:grid-cols-3">
            {PILLARS.slice(0, 3).map(({ name, Icon }) => (
              <SpotlightCard key={name} className="p-7">
                <Icon trigger="parent" size={32} className="text-fg" />
                <h3 className="mt-10 text-xl font-semibold text-fg">{name}</h3>
                <p className="mt-2 text-sm text-fg-2">
                  Glass surface, inner highlight and a radial glow that tracks the pointer.
                </p>
              </SpotlightCard>
            ))}
          </div>
        </Block>

        <Block title="Kinetic typography" description="Masked word-by-word reveal, triggered in view.">
          <RevealText
            text="Work happens. Activity is captured. *Reports happen automatically.*"
            className="max-w-4xl text-display-lg font-semibold text-fg"
          />
        </Block>

        <Block
          title="MediaSlot"
          description="Left: code-built fallback (hover for the dev badge). Right: screenshot mode with reveal + parallax."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            {/* MediaSlot: drop a screenshot at /public/images/slots/playground-mockup.png and set `src` in config/media-slots.ts */}
            <MediaSlot
              id="playground-mockup"
              aspectRatio="16/11"
              alt="Team snapshot showing three employees with live status and their SSO apps"
              fallbackComponent={<TeamSnapshotMock />}
            />
            <MediaSlot
              id="playground-screenshot"
              aspectRatio="16/11"
              alt="Sample screenshot rendered inside the MediaSlot glass frame"
              fallbackComponent={<TeamSnapshotMock />}
            />
          </div>
        </Block>
      </Container>
    </div>
  );
}
