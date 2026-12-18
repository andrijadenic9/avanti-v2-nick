import { problems } from "@/content/home";
import { MediaSlot } from "@/components/media/media-slot";
import { TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/ui/section-intro";
import { visualFor } from "@/components/visuals";

/** The four trucking-office problems, each answered in one calm card. */
export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="py-24 md:py-32">
      <Container>
        <SectionIntro
          id="problems-title"
          title={problems.title}
          description={problems.description}
        />

        <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
          {problems.items.map((item, index) => (
            <Reveal
              as="li"
              key={item.key}
              delay={(index % 2) * 80}
              className="flex flex-col rounded-card bg-surface px-7 pt-9 pb-7 sm:px-10 sm:pt-11 sm:pb-10"
            >
              <h3 className="text-headline text-balance">{item.problem}</h3>
              <p className="mt-3 max-w-[30rem] text-pretty text-ink-2">{item.solution}</p>
              <TextLink href={item.link.href} className="mt-4 self-start">
                Learn more<span className="sr-only"> {item.link.srLabel}</span>
              </TextLink>
              <div className="mt-auto pt-8">
                <MediaSlot
                  id={item.slot}
                  tone="canvas"
                  fallback={visualFor(item.visual)}
                  sizes="(min-width: 768px) 560px, 100vw"
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
