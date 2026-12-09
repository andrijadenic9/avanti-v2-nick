import { anchors } from "@/config/site";
import { industries } from "@/content/home";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ArrowRightIcon } from "@/components/icons/ui/glyphs";
import { FadeIn } from "@/components/motion/fade-in";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const sectors = industries.sectors.map((name, index) => ({ name, index }));
const ROWS = [sectors.slice(0, 7), sectors.slice(7)] as const;

/** Section 7 — Built for Organizations That Keep Moving (industries marquee). */
export function Industries() {
  return (
    <Section id="industries" aria-labelledby="industries-title" className="overflow-hidden">
      <Container>
        <SectionHeading
          id="industries-title"
          eyebrow={industries.eyebrow}
          title={industries.title}
          description={industries.support}
          align="center"
          className="mx-auto"
        />
      </Container>

      {/* One clip + edge-fade region for both rows. The rows must not clip on
          their own: a hovered card lifts above its row, and its shadow falls
          below it. The vertical padding gives both room, and the margins
          offset it so the section's spacing stays the same. */}
      <FadeIn className="mt-8 -mb-8 lg:mt-12">
        <div className="flex flex-col gap-4 overflow-hidden py-8 fade-x [--fade-size:10%]">
          {ROWS.map((row, rowIndex) => (
            <MarqueeRow
              key={rowIndex}
              items={row}
              reverse={rowIndex === 1}
              duration={rowIndex === 0 ? 52 : 46}
            />
          ))}
        </div>
      </FadeIn>

      <Container className="mt-14 flex justify-center">
        <ButtonLink
          href={`/solutions#${anchors.solutions.industries}`}
          variant="secondary"
          withArrow
        >
          Explore solutions by industry
        </ButtonLink>
      </Container>
    </Section>
  );
}

function MarqueeRow({
  items,
  reverse,
  duration,
}: {
  items: readonly { name: string; index: number }[];
  reverse: boolean;
  duration: number;
}) {
  return (
    <div className="group/marquee relative flex motion-reduce:justify-center">
      <div
        className={cn(
          "flex w-max shrink-0 animate-marquee gap-4 pr-4 group-hover/marquee:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center",
          reverse && "[animation-direction:reverse]",
        )}
        style={cssVars({ "--marquee-duration": `${duration}s` })}
      >
        <SectorList items={items} />
        <SectorList items={items} hidden />
      </div>
    </div>
  );
}

function SectorList({
  items,
  hidden = false,
}: {
  items: readonly { name: string; index: number }[];
  hidden?: boolean;
}) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={cn("flex shrink-0 gap-4", hidden && "motion-reduce:hidden")}
    >
      {items.map((sector) => (
        <li
          key={sector.name}
          className="group/sector flex items-center gap-4 rounded-full glass py-3 pr-6 pl-3 transition-[border-color,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:border-line-accent sm:py-4 sm:pr-8"
        >
          <span className="grid size-10 place-items-center rounded-full bg-brand-tint font-mono text-xs text-brand transition-colors duration-500 group-hover/sector:bg-brand group-hover/sector:text-on-brand sm:size-12">
            {String(sector.index + 1).padStart(2, "0")}
          </span>
          <span className="text-lg font-semibold tracking-[-0.02em] whitespace-nowrap text-fg sm:text-2xl">
            {sector.name}
          </span>
          <ArrowRightIcon
            size={18}
            className="-ml-2 text-brand opacity-0 transition-[opacity,margin] duration-500 group-hover/sector:ml-0 group-hover/sector:opacity-100"
          />
        </li>
      ))}
    </ul>
  );
}
