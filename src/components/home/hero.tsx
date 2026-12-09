import { primaryCta } from "@/config/site";
import { hero } from "@/content/home";
import { cssVars } from "@/lib/css";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { Magnetic } from "@/components/motion/magnetic";
import { RevealText } from "@/components/motion/reveal-text";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ConvergenceStage } from "./convergence/convergence-stage";

/** Section 1 — Hero with the Convergence centerpiece. */
export function Hero() {
  return (
    <section className="relative isolate overflow-x-clip pt-28 pb-28 md:pt-36 md:pb-36">
      <HeroBackdrop />

      <Container className="flex flex-col items-center text-center">
        <p className="anim-rise inline-flex items-center gap-2.5 rounded-full glass py-1.5 pr-4 pl-2 text-[0.8125rem] font-medium text-fg-2">
          <span className="relative flex size-5 items-center justify-center rounded-full bg-brand-tint">
            <span className="absolute size-2 animate-ping rounded-full bg-brand/60 motion-reduce:animate-none" />
            <span className="relative size-2 rounded-full bg-brand" />
          </span>
          {hero.badge}
        </p>

        <RevealText
          as="h1"
          trigger="mount"
          text={hero.title}
          delay={140}
          stagger={70}
          className="mt-8 max-w-5xl text-display-2xl font-semibold text-balance text-fg"
        />

        <p
          className="anim-rise mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-fg-2 md:text-xl"
          style={cssVars({ "--rise-delay": "420ms" })}
        >
          {hero.description}
        </p>

        <div
          className="anim-rise mt-10 flex flex-wrap items-center justify-center gap-3"
          style={cssVars({ "--rise-delay": "540ms" })}
        >
          <Magnetic>
            <ButtonLink href={primaryCta.href} size="lg" withArrow>
              {primaryCta.label}
            </ButtonLink>
          </Magnetic>
          <ButtonLink href={hero.secondaryCta.href} variant="secondary" size="lg">
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>

        <ul
          className="anim-rise mt-8 flex flex-wrap items-center justify-center gap-2"
          style={cssVars({ "--rise-delay": "660ms" })}
        >
          {hero.trust.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-glass-subtle px-3 py-1.5 text-[0.8125rem] text-fg-2"
            >
              <CheckGlyph size={14} className="text-brand" />
              {item}
            </li>
          ))}
        </ul>
      </Container>

      <Container
        className="anim-rise relative mt-14 md:mt-20"
        style={cssVars({ "--rise-delay": "380ms" })}
      >
        <ConvergenceStage />
      </Container>
    </section>
  );
}

function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-blueprint" />
      <div className="absolute -top-[18rem] left-1/2 size-[min(76rem,170vw)] -translate-x-1/2">
        <div className="absolute inset-[8%] animate-mesh-drift rounded-full bg-[radial-gradient(closest-side,var(--color-mesh-1),transparent)] blur-3xl" />
        <div
          className="absolute top-[10%] left-[-12%] size-[62%] animate-mesh-drift rounded-full bg-[radial-gradient(closest-side,var(--color-mesh-2),transparent)] blur-3xl"
          style={cssVars({ "--drift-duration": "26s" })}
        />
        <div
          className="absolute top-[22%] right-[-14%] size-[58%] animate-mesh-drift rounded-full bg-[radial-gradient(closest-side,var(--color-mesh-3),transparent)] blur-3xl [animation-direction:alternate-reverse]"
          style={cssVars({ "--drift-duration": "30s" })}
        />
      </div>
    </div>
  );
}
