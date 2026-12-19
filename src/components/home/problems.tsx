import { problems } from "@/content/home";
import { MediaSlot } from "@/components/media/media-slot";
import { TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/ui/section-intro";

/**
 * The four trucking-office problems as apple.com-style promo tiles: centered
 * problem, answer and "Learn more ›" on top, the tile's own image slot
 * anchored to the bottom, edge to edge. Never a /features visual.
 */
export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="py-24 md:py-32">
      <Container>
        <SectionIntro
          id="problems-title"
          title={problems.title}
          description={problems.description}
        />

        {/* Grid rows stretch, so both tiles in a row share one height; each
            image is pinned to the bottom, so the images line up too. */}
        <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
          {problems.items.map((item, index) => (
            <Reveal
              as="li"
              key={item.key}
              delay={(index % 2) * 80}
              className="flex flex-col overflow-hidden rounded-card bg-surface"
            >
              <div className="px-8 pt-10 pb-6 text-center md:px-10 md:pt-12 md:pb-8">
                <h3 className="text-headline text-balance">{item.problem}</h3>
                <p className="mx-auto mt-3 max-w-[26rem] text-pretty text-ink-2">{item.solution}</p>
                <div className="mt-4">
                  <TextLink href={item.link.href}>
                    Learn more<span className="sr-only"> {item.link.srLabel}</span>
                  </TextLink>
                </div>
              </div>
              <MediaSlot
                id={item.slot}
                frame="bleed"
                sizes="(min-width: 768px) 560px, 100vw"
                className="mt-auto"
              />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
