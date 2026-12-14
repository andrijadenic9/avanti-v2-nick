import { problem } from "@/content/home";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";
import { problemArt } from "./art/problem-art";
import { HomeHeading } from "./home-heading";
import { InView } from "./in-view";

/**
 * 2 · The problem — three calm cards, each with a small geometric scene of
 * what goes wrong when every app lives on its own. Hovering a card makes its
 * problem a little louder (silos drift, pulses race).
 */
export function Problem() {
  return (
    <section aria-labelledby="problem-title" className="relative py-28 md:py-40">
      <Container>
        <HomeHeading
          id="problem-title"
          align="center"
          title={problem.title}
          muted={problem.muted}
          className="mx-auto"
          titleClassName="max-w-[19ch]"
        />

        <div className="mt-16 grid gap-5 md:mt-24 lg:grid-cols-3">
          {problem.cards.map((card, index) => {
            const Art = problemArt[card.key];
            return (
              <FadeIn key={card.key} delay={index * 0.08} className="h-full">
                <article className="group/card glass relative flex h-full flex-col rounded-[1.75rem] p-2">
                  <InView className="relative overflow-hidden rounded-[1.375rem] bg-page px-3 pt-7 pb-3">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-dots opacity-70 [mask-image:radial-gradient(closest-side,var(--color-fg),transparent)]"
                    />
                    <Art />
                  </InView>
                  <div className="px-5 pt-7 pb-6 md:px-6">
                    <h3 className="text-xl font-medium tracking-[-0.02em] text-fg">{card.title}</h3>
                    <p className="mt-2.5 leading-relaxed text-pretty text-fg-2">{card.text}</p>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
