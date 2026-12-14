import type { ComponentType } from "react";
import { benefits, type BenefitKey } from "@/content/home";
import type { IconProps } from "@/components/icons/icon-base";
import {
  ClickIcon,
  ManagerIcon,
  StopwatchIcon,
  TimerOffIcon,
} from "@/components/icons/concepts/concept-icons";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";
import { HomeHeading } from "./home-heading";

/** One restrained stroke glyph per outcome (bespoke set, draws in once). */
const ICONS: Record<BenefitKey, ComponentType<IconProps>> = {
  hours: TimerOffIcon,
  offboard: ClickIcon,
  lines: ManagerIcon,
  setup: StopwatchIcon,
};

/**
 * 4 · Benefits — a large contrast sheet (`data-surface="contrast"`): light in
 * every theme, so the section reads as a calm, distinct "page" mid-scroll.
 * Deliberately typographic: Problem, SSO Hub and Ecosystem carry the
 * illustrations, so these four outcomes are set as editorial stat cards
 * (two-tone stat · hairline · title · line of copy) with no art at all.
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
              const Icon = ICONS[item.key];
              const { stat } = item;
              return (
                <FadeIn key={item.key} delay={(index % 2) * 0.08} className="h-full">
                  <article className="group glass flex h-full flex-col rounded-[1.75rem] p-7 transition-[translate,box-shadow,border-color] duration-500 ease-out-expo hover:border-line-strong hover:shadow-elevated motion-safe:hover:-translate-y-1 md:p-9 lg:p-10">
                    <div className="flex items-start justify-between gap-6">
                      <p className="text-headline-xl font-medium whitespace-nowrap tabular-nums">
                        <span aria-hidden="true">
                          {"prefix" in stat ? <span className="text-fg-muted">{stat.prefix}</span> : null}
                          <span className="text-fg">{stat.value}</span>
                          {/* Display tracking pinches the word space after narrow numerals ("1"). */}
                          <span className="ml-[0.12em] text-fg-muted"> {stat.unit}</span>
                        </span>
                        <span className="sr-only">{stat.label}</span>
                      </p>
                      <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-line text-fg-2 transition-colors duration-500 group-hover:border-line-strong group-hover:text-brand-ink">
                        <Icon size={20} trigger="inView" />
                      </span>
                    </div>

                    {/* Hairline; a brand line sweeps across it on hover. */}
                    <div aria-hidden="true" className="relative mt-12 h-px overflow-hidden bg-line md:mt-16">
                      <div className="absolute inset-0 origin-left scale-x-0 bg-brand transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
                    </div>

                    <h3 className="mt-6 text-xl font-medium tracking-[-0.02em] text-fg">{item.title}</h3>
                    <p className="mt-2 max-w-[44ch] leading-relaxed text-pretty text-fg-2">{item.text}</p>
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
