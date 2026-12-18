import { problems } from "@/content/home";
import { ProblemIcon } from "@/components/home/problem-icon";
import { TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/ui/section-intro";

/**
 * The four trucking-office problems, each answered in one compact card:
 * icon, problem, answer, "Learn more ›". The product visuals live on /features.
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

        {/* Grid rows stretch, so both cards in a row share one height. */}
        <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
          {problems.items.map((item, index) => (
            <Reveal
              as="li"
              key={item.key}
              delay={(index % 2) * 80}
              className="flex flex-col rounded-card bg-surface p-8 md:p-10"
            >
              <ProblemIcon name={item.key} className="size-7 text-accent md:size-8" />
              <h3 className="mt-6 text-headline text-balance">{item.problem}</h3>
              <p className="mt-3 max-w-[30rem] text-pretty text-ink-2">{item.solution}</p>
              <div className="mt-auto pt-4">
                <TextLink href={item.link.href}>
                  Learn more<span className="sr-only"> {item.link.srLabel}</span>
                </TextLink>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
