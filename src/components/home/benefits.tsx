import { benefits } from "@/content/home";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";
import { benefitArt } from "./art/benefit-art";
import { HomeHeading } from "./home-heading";
import { InView } from "./in-view";

/**
 * 4 · Benefits — a large contrast sheet (`data-surface="contrast"`): light in
 * every theme, so the section reads as a calm, distinct "page" mid-scroll.
 */
export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="relative py-16 md:py-24">
      <Container>
        <div
          data-surface="contrast"
          className="surface-sheet relative overflow-hidden rounded-[2rem] px-5 py-16 sm:px-8 md:rounded-[2.5rem] md:px-12 md:py-20 lg:px-16 lg:py-24"
        >
          <HomeHeading
            id="benefits-title"
            layout="split"
            title={benefits.title}
            description={benefits.description}
            titleClassName="max-w-[13ch]"
          >
            <div>
              <ButtonLink href={benefits.cta.href} variant="secondary" withArrow>
                {benefits.cta.label}
              </ButtonLink>
            </div>
          </HomeHeading>

          <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 md:gap-5">
            {benefits.items.map((item, index) => {
              const Art = benefitArt[item.key];
              return (
                <FadeIn key={item.key} delay={(index % 2) * 0.08} className="h-full">
                  <article className="glass flex h-full flex-col rounded-[1.75rem] p-2">
                    <InView className="relative overflow-hidden rounded-[1.375rem] bg-page px-3 py-6">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-dots opacity-70 [mask-image:radial-gradient(closest-side,var(--color-fg),transparent)]"
                      />
                      <Art />
                    </InView>
                    <div className="px-5 pt-6 pb-6 md:px-6">
                      <h3 className="text-xl font-medium tracking-[-0.02em] text-fg">{item.title}</h3>
                      <p className="mt-2 leading-relaxed text-pretty text-fg-2">{item.text}</p>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
