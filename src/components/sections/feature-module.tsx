import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export type Capability = { readonly title: string; readonly text: string };

type FeatureModuleProps = {
  id: string;
  /** 1-based module number, shown as a mono index. */
  index: number;
  eyebrow: string;
  /** H2 — supports `*accent*` words. */
  title: string;
  description: ReactNode;
  capabilities: readonly Capability[];
  /** Animated icon for the module badge (use `trigger="inView"`). */
  icon: ReactNode;
  /** The module's showcase — a <MediaSlot/>. */
  visual: ReactNode;
  /**
   * `stacked`: heading → full-width visual → capability grid (wide demos).
   * `split`: copy column beside a visual that stays pinned while you read.
   */
  layout?: "stacked" | "split";
  /** Split layout: put the visual on the left. */
  reverse?: boolean;
  /** Footer content under the capabilities (e.g. a "Try it" hint). */
  children?: ReactNode;
};

/** Capability grid columns on large screens, by item count (full rows only). */
const LG_COLS: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/** One platform module: kinetic heading, capability list and a live showcase. */
export function FeatureModule({
  id,
  index,
  eyebrow,
  title,
  description,
  capabilities,
  icon,
  visual,
  layout = "split",
  reverse = false,
  children,
}: FeatureModuleProps) {
  const titleId = `${id}-title`;
  const badge = (
    <div className="mb-8 flex items-center gap-3">
      <span className="grid size-12 place-items-center rounded-2xl bg-brand-tint text-brand">
        {icon}
      </span>
      <span className="font-mono text-xs text-fg-muted tabular-nums">
        {String(index).padStart(2, "0")} / 06
      </span>
    </div>
  );

  if (layout === "stacked") {
    return (
      <section id={id} aria-labelledby={titleId} className="relative scroll-mt-36 py-20 md:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              {badge}
              <SectionHeading id={titleId} eyebrow={eyebrow} title={title} size="md" />
            </div>
            <FadeIn
              as="p"
              delay={0.1}
              className="text-lg leading-relaxed text-pretty text-fg-2 lg:col-span-5 lg:pb-2"
            >
              {description}
            </FadeIn>
          </div>
          <FadeIn className="mt-12 md:mt-16">{visual}</FadeIn>
          <Stagger
            as="ul"
            className={cn(
              "mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2",
              // Glass: the hairline grid opens up into separate frosted tiles.
              "glass:gap-3 glass:overflow-visible glass:rounded-none glass:border-0 glass:bg-transparent",
              LG_COLS[capabilities.length] ?? "lg:grid-cols-3",
            )}
          >
            {capabilities.map((capability) => (
              <StaggerItem
                as="li"
                key={capability.title}
                className="bg-page p-6 sm:[&:last-child:nth-child(odd)]:col-span-2 lg:[&:last-child:nth-child(odd)]:col-span-1 glass:rounded-card glass:border glass:border-glass-stroke glass:bg-glass glass:shadow-glass glass:glass-sm"
              >
                <CapabilityBody capability={capability} />
              </StaggerItem>
            ))}
          </Stagger>
          {children}
        </Container>
      </section>
    );
  }

  return (
    <section id={id} aria-labelledby={titleId} className="relative scroll-mt-36 py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className={cn("lg:col-span-5", reverse && "lg:order-2")}>
            <div>
              {badge}
              <SectionHeading
                id={titleId}
                eyebrow={eyebrow}
                title={title}
                description={description}
                size="md"
              />
              <Stagger as="ul" className="mt-10 flex flex-col">
                {capabilities.map((capability) => (
                  <StaggerItem
                    as="li"
                    key={capability.title}
                    className="border-t border-line py-5 last:border-b"
                  >
                    <CapabilityBody capability={capability} />
                  </StaggerItem>
                ))}
              </Stagger>
              {children}
            </div>
          </div>
          <FadeIn className={cn("lg:col-span-7", reverse && "lg:order-1")}>
            <div className="lg:sticky lg:top-40">{visual}</div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

function CapabilityBody({ capability }: { capability: Capability }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
        <CheckGlyph size={12} />
      </span>
      <div>
        <p className="font-semibold tracking-[-0.01em] text-fg">{capability.title}</p>
        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-pretty text-fg-2">
          {capability.text}
        </p>
      </div>
    </div>
  );
}
