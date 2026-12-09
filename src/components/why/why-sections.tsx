import type { ComponentType } from "react";
import { primaryCta } from "@/config/site";
import { matrix, optimized, positioning, type PositioningKey } from "@/content/why";
import { cn } from "@/lib/cn";
import type { IconProps } from "@/components/icons/icon-base";
import {
  IdCardIcon,
  KeyIcon,
  LayersIcon,
  StopwatchIcon,
} from "@/components/icons/concepts/concept-icons";
import { AccessIcon } from "@/components/icons/pillars/pillar-icons";
import { CheckIcon } from "@/components/icons/ui/check-icon";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Magnetic } from "@/components/motion/magnetic";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

/* Positioning cards --------------------------------------------------------- */

const ICONS: Record<PositioningKey, ComponentType<IconProps>> = {
  iam: AccessIcon,
  suites: KeyIcon,
  it: LayersIcon,
  hr: IdCardIcon,
  time: StopwatchIcon,
};

/** 2 wide cards on top, 3 below (on large screens). */
const SPANS = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export function PositioningCards() {
  return (
    <Section id="positioning" aria-labelledby="positioning-title">
      <Container>
        <SectionHeading
          id="positioning-title"
          eyebrow={positioning.eyebrow}
          title={positioning.title}
          description={positioning.description}
        />
        <Stagger as="ul" className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-6">
          {positioning.cards.map((card, index) => {
            const Icon = ICONS[card.key];
            return (
              <StaggerItem
                as="li"
                key={card.key}
                className={cn(SPANS[index], index === 4 && "sm:col-span-2 lg:col-span-2")}
              >
                <SpotlightCard className="flex h-full flex-col p-6 md:p-7">
                  <span className="flex items-center justify-between gap-4">
                    <span className="grid size-12 place-items-center rounded-2xl bg-brand-tint text-brand">
                      <Icon trigger="parent" size={24} />
                    </span>
                    <span className="font-mono text-xs text-fg-muted">0{index + 1}</span>
                  </span>
                  <p className="mt-6 font-mono text-eyebrow leading-relaxed text-fg-muted uppercase">{card.versus}</p>
                  <p className="mt-4 text-lg leading-snug text-fg-2">{card.them}</p>
                  <p className="mt-2 text-xl leading-snug font-semibold tracking-[-0.015em] text-balance text-fg">
                    {card.us}
                  </p>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}

/* Positioning matrix -------------------------------------------------------- */

const STRONG = new Set(["Core", "Core Proposition", "Included"]);

export function PositioningMatrix() {
  return (
    <Section id="matrix" aria-labelledby="matrix-title">
      <Container>
        <SectionHeading
          id="matrix-title"
          eyebrow={matrix.eyebrow}
          title={matrix.title}
          align="center"
          className="mx-auto"
        />
        <FadeIn className="mt-14 lg:mt-20">
          <div className="relative overflow-x-auto rounded-card glass">
            <table className="w-full min-w-[46rem] border-collapse text-left">
              <caption className="sr-only">
                Platform focus comparison across capability areas. {matrix.disclaimer}
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="sticky left-0 z-10 bg-elevated/95 px-5 py-5 font-mono text-eyebrow font-normal text-fg-muted uppercase md:bg-transparent">
                    Capability area
                  </th>
                  {matrix.columns.map((column, index) => (
                    <th
                      key={column}
                      scope="col"
                      className={cn(
                        "px-4 py-5 text-center text-sm font-semibold",
                        index === 0 ? "bg-brand-tint/70 text-brand" : "text-fg-2",
                      )}
                    >
                      {index === 0 ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="size-2 rounded-full bg-brand shadow-brand" />
                          {column}
                        </span>
                      ) : (
                        column
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.rows.map((row) => (
                  <tr
                    key={row.area}
                    className="group/row border-b border-line transition-colors duration-300 last:border-b-0 hover:bg-glass-subtle"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-elevated/95 px-5 py-4 text-[0.9375rem] font-semibold text-fg md:bg-transparent"
                    >
                      {row.area}
                    </th>
                    {row.values.map((value, index) => (
                      <td
                        key={`${row.area}-${index}`}
                        className={cn(
                          "px-4 py-4 text-center text-sm",
                          index === 0 && "bg-brand-tint/70 font-semibold text-fg",
                          index > 0 && (STRONG.has(value) ? "font-medium text-fg" : "text-fg-muted"),
                        )}
                      >
                        {index === 0 ? (
                          <span className="inline-flex items-center gap-1.5">
                            <CheckIcon trigger="inView" size={16} className="text-brand" />
                            {value}
                          </span>
                        ) : (
                          value
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-pretty text-fg-muted italic">
            {matrix.disclaimer}
          </p>
        </FadeIn>
      </Container>
    </Section>
  );
}

/* Better optimized ---------------------------------------------------------- */

export function OptimizedChecklist() {
  return (
    <section aria-labelledby="optimized-title" className="relative py-16 md:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] glass px-6 py-16 sm:px-12 md:rounded-[2.5rem] md:py-24">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-1/2 right-[-10%] size-[70%] animate-mesh-drift rounded-full bg-[radial-gradient(closest-side,var(--color-mesh-1),transparent)] blur-3xl" />
          </div>
          <SectionHeading
            id="optimized-title"
            eyebrow={optimized.eyebrow}
            title={optimized.title}
            align="center"
            className="mx-auto"
          />
          <Stagger as="ul" className="mx-auto mt-14 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {optimized.points.map((point) => (
              <StaggerItem
                as="li"
                key={point}
                className="flex items-start gap-3 rounded-2xl border border-line bg-glass-subtle p-5"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-on-brand">
                  <CheckIcon trigger="inView" size={16} />
                </span>
                <span className="pt-1 font-medium text-pretty text-fg">{point}</span>
              </StaggerItem>
            ))}
          </Stagger>
          <FadeIn delay={0.2} className="mt-12 flex justify-center">
            <Magnetic>
              <ButtonLink href={primaryCta.href} size="lg" withArrow>
                {primaryCta.label}
              </ButtonLink>
            </Magnetic>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
