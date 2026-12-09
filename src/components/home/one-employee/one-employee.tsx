import { oneEmployee } from "@/content/home";
import { OrgChartDemo } from "@/components/demos/org-chart/org-chart-demo";
import { GripGlyph } from "@/components/icons/ui/glyphs";
import { MediaSlot } from "@/components/media/media-slot";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { EmployeePipeline } from "./employee-pipeline";

/** Section 5 — Interactive Showcase: the "One Employee" model. */
export function OneEmployee() {
  return (
    <Section id="one-employee" aria-labelledby="one-employee-title" className="pb-0 md:pb-0">
      <Container>
        <SectionHeading
          id="one-employee-title"
          eyebrow={oneEmployee.eyebrow}
          title={oneEmployee.title}
          description={oneEmployee.description}
          align="center"
          className="mx-auto"
        />
      </Container>

      <EmployeePipeline />

      <Container className="py-24 md:py-32">
        <FadeIn className="mx-auto mb-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-line-accent bg-brand-tint px-4 py-3 text-[0.9375rem] text-fg sm:items-center">
          <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-brand text-on-brand sm:mt-0">
            <GripGlyph size={14} />
          </span>
          <p>{oneEmployee.tryIt}</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          {/* Screenshot slot: add /public/images/slots/home-drag-drop-org.png, then set its `src` in src/config/media-slots.ts */}
          <MediaSlot
            id="home-drag-drop-org"
            aspectRatio={{ base: "3/4", sm: "4/3", lg: "16/8" }}
            alt="Interactive org chart: drag an employee from Sales to IT Operations and watch the team lead, connector and SSO app access update."
            fallbackComponent={<OrgChartDemo />}
          />
        </FadeIn>
      </Container>
    </Section>
  );
}
