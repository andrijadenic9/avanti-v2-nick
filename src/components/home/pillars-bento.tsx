import type { ReactNode } from "react";
import { pillars } from "@/content/home";
import { cn } from "@/lib/cn";
import type { MediaSlotId } from "@/config/media-slots";
import {
  AccessIcon,
  ActivityIcon,
  AppsIcon,
  PeopleIcon,
  ReportsIcon,
  WorkforceIcon,
} from "@/components/icons/pillars/pillar-icons";
import { MediaSlot } from "@/components/media/media-slot";
import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { AccessPreview } from "@/components/previews/access-preview";
import { ActivityPreview } from "@/components/previews/activity-preview";
import { AppsPreview } from "@/components/previews/apps-preview";
import { PeoplePreview } from "@/components/previews/people-preview";
import { ReportsPreview } from "@/components/previews/reports-preview";
import { WorkforcePreview } from "@/components/previews/workforce-preview";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

type PillarKey = (typeof pillars.items)[number]["key"];

// Named imports: a server component can render client components, but cannot
// index into a plain object exported from a "use client" module.
const ICONS = {
  people: PeopleIcon,
  access: AccessIcon,
  apps: AppsIcon,
  workforce: WorkforceIcon,
  activity: ActivityIcon,
  reports: ReportsIcon,
} as const;

/** Bento rhythm: wide · narrow / narrow · wide / wide · narrow. */
const LAYOUT: Record<
  PillarKey,
  {
    wide: boolean;
    slot: MediaSlotId;
    preview: ReactNode;
    alt: string;
    /** Phone frame for previews whose content is taller than a narrow 4/3 frame. */
    phoneFrame?: string;
  }
> = {
  people: {
    wide: true,
    slot: "home-pillar-people",
    preview: <PeoplePreview />,
    alt: "Live org chart with department filter and online, idle, offline and absent states.",
  },
  access: {
    wide: false,
    slot: "home-pillar-access",
    preview: <AccessPreview />,
    alt: "Single Sign-On followed by a two-factor code, unlocking every connected app.",
  },
  apps: {
    wide: false,
    slot: "home-pillar-apps",
    preview: <AppsPreview />,
    alt: "Per-app comparison of who has access versus who actively uses it.",
    phoneFrame: "max-sm:aspect-auto max-sm:h-66",
  },
  workforce: {
    wide: true,
    slot: "home-pillar-workforce",
    preview: <WorkforcePreview />,
    alt: "Current shift countdown, a weekly shift strip with a company holiday, and a leave approval.",
    phoneFrame: "max-sm:aspect-auto max-sm:h-80",
  },
  activity: {
    wide: true,
    slot: "home-pillar-activity",
    preview: <ActivityPreview />,
    alt: "Automatically captured, timestamped activity log with no manual timers.",
  },
  reports: {
    wide: false,
    slot: "home-pillar-reports",
    preview: <ReportsPreview />,
    alt: "Weekly performance score, daily scores and application reach.",
  },
};

/** Section 4 — The 6 Connected Pillars (spotlight bento grid). */
export function PillarsBento() {
  return (
    <Section id="pillars" aria-labelledby="pillars-title">
      <Container>
        <SectionHeading
          id="pillars-title"
          eyebrow={pillars.eyebrow}
          title={pillars.title}
          description={pillars.description}
        />

        <Stagger as="ul" each={0.08} className="mt-16 grid gap-4 lg:mt-20 lg:grid-cols-3 lg:gap-5">
          {pillars.items.map((pillar, index) => {
            const layout = LAYOUT[pillar.key];
            const Icon = ICONS[pillar.key];
            return (
              <StaggerItem as="li" key={pillar.key} className={cn(layout.wide && "lg:col-span-2")}>
                <SpotlightCard
                  className={cn(
                    "flex h-full flex-col gap-6 p-5 sm:p-6",
                    layout.wide &&
                      "lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch lg:gap-8",
                  )}
                >
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between">
                      <span className="grid size-12 place-items-center rounded-2xl bg-brand-tint text-brand">
                        <Icon trigger="parent" size={26} />
                      </span>
                      <span className="font-mono text-xs text-fg-muted">0{index + 1} / 06</span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-fg sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-pretty text-fg-2">
                      {pillar.text}
                    </p>
                  </div>
                  {/* Screenshot slot: add /public/images/slots/<slot-id>.png (see src/config/media-slots.ts) */}
                  <MediaSlot
                    id={layout.slot}
                    frame="inset"
                    aspectRatio={layout.wide ? { base: "4/3", lg: "5/4" } : "4/3"}
                    alt={layout.alt}
                    fallbackComponent={layout.preview}
                    sizes="(min-width: 1024px) 34vw, 92vw"
                    className={cn(
                      // A fixed phone height, not a min-height: min-height + aspect-ratio
                      // raises the min-content width and would widen the whole grid column.
                      layout.phoneFrame,
                      layout.wide && "lg:aspect-auto lg:h-full lg:min-h-72",
                    )}
                  />
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
