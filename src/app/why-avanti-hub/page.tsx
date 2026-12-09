import type { Metadata } from "next";
import { fragmentation, whyHero } from "@/content/why";
import { PageTransition } from "@/components/layout/page-transition";
import { FadeIn } from "@/components/motion/fade-in";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SystemsCollapse } from "@/components/why/systems-collapse";
import { OptimizedChecklist, PositioningCards, PositioningMatrix } from "@/components/why/why-sections";

export const metadata: Metadata = {
  title: "Why Avanti Hub",
  description: whyHero.description,
  alternates: { canonical: "/why-avanti-hub" },
};

export default function WhyAvantiHubPage() {
  return (
    <PageTransition>
      <PageHero eyebrow={whyHero.eyebrow} title={whyHero.title} description={whyHero.description} />

      <Section id="fragmentation" aria-labelledby="fragmentation-title" className="pb-0 md:pb-0">
        <Container>
          <SectionHeading
            id="fragmentation-title"
            eyebrow={fragmentation.eyebrow}
            title={fragmentation.title}
            align="center"
            className="mx-auto"
          />
          {/* Text version of the comparison (also the reduced-motion story). */}
          <FadeIn className="mx-auto mt-10 grid max-w-4xl gap-6 text-sm sm:grid-cols-2">
            <div>
              <p className="font-mono text-eyebrow text-fg-muted uppercase">{fragmentation.oldModel.label}</p>
              <p className="mt-3 leading-relaxed text-fg-2">
                {fragmentation.oldModel.tools.map((tool) => `${tool.name} (${tool.role})`).join(" + ")}
              </p>
            </div>
            <div>
              <p className="font-mono text-eyebrow text-brand uppercase">{fragmentation.newModel.label}</p>
              <p className="mt-3 leading-relaxed font-medium text-fg">
                {fragmentation.newModel.items.join(" · ")}
              </p>
            </div>
          </FadeIn>
        </Container>
        <SystemsCollapse />
      </Section>

      <PositioningCards />
      <PositioningMatrix />
      <OptimizedChecklist />
    </PageTransition>
  );
}
