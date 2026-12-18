import { setupSteps } from "@/content/features";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/ui/section-intro";

/**
 * How setup works: three steps on hairlines (the Home "points" style). The
 * order lives in the <ol>, not in visible numbers. Opens the surface band
 * that <Faq /> continues.
 */
export function SetupSteps() {
  return (
    <section
      id="setup"
      aria-labelledby="setup-title"
      className="bg-surface pt-24 pb-12 md:pt-32 md:pb-16"
    >
      <Container>
        <SectionIntro
          id="setup-title"
          title={setupSteps.title}
          description={setupSteps.description}
        />

        <ol className="mt-14 grid gap-x-10 gap-y-10 md:mt-20 md:grid-cols-3">
          {setupSteps.steps.map((step, index) => (
            <Reveal as="li" key={step.key} delay={index * 80} className="border-t border-line pt-6">
              <h3 className="text-[1.1875rem] leading-snug font-semibold tracking-[-0.02em] text-balance">
                {step.title}
              </h3>
              <p className="mt-2.5 text-pretty text-ink-2">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
