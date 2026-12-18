import { cn } from "@/lib/cn";
import type { FeatureSection as FeatureSectionContent } from "@/content/features";
import { MediaSlot } from "@/components/media/media-slot";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { visualFor } from "@/components/visuals";

type FeatureSectionProps = {
  section: FeatureSectionContent;
  /** Image on the left on desktop (alternates down the page). */
  reverse?: boolean;
  /** Section background; the slot panel takes the opposite color. */
  surface?: boolean;
};

/** One capability: heading, lead, a plain hairline list, and a 16:10 slot. */
export function FeatureSection({ section, reverse = false, surface = false }: FeatureSectionProps) {
  const titleId = `${section.id}-title`;

  return (
    <section
      id={section.id}
      aria-labelledby={titleId}
      className={cn("py-24 md:py-32", surface && "bg-surface")}
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className={cn(reverse && "lg:order-2")}>
            <h2 id={titleId} className="text-title text-balance lg:text-[3rem]">
              {section.title}
            </h2>
            <p className="mt-5 text-lead text-pretty text-ink-2">{section.description}</p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {section.points.map((point) => (
                <li key={point.text} className="flex items-baseline justify-between gap-6 py-3.5">
                  <span className="text-pretty">{point.text}</span>
                  {point.note ? (
                    <span className="shrink-0 text-[0.9375rem] text-ink-2">{point.note}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className={cn(reverse && "lg:order-1")}>
            <MediaSlot
              id={section.slot}
              tone={surface ? "canvas" : "surface"}
              fallback={visualFor(section.visual)}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="rounded-card"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
