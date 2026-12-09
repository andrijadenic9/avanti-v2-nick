import type { Route } from "next";
import type { ReactNode } from "react";
import { primaryCta } from "@/config/site";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { Magnetic } from "@/components/motion/magnetic";
import { RevealText } from "@/components/motion/reveal-text";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

type PageHeroProps = {
  eyebrow: string;
  /** H1 — supports `*accent*` words. */
  title: string;
  description: ReactNode;
  secondary?: { label: string; href: Route };
  /** Hide the CTA row (e.g. when the page supplies its own control, like the billing toggle). */
  showCta?: boolean;
  /** Extra content under the CTA row (sub-nav, toggle…). */
  aside?: ReactNode;
  /** A visual that rises below the copy. */
  children?: ReactNode;
  className?: string;
};

/**
 * Hero for inner pages: ambient mesh light over the blueprint grid, a
 * mount-triggered kinetic H1, and the magnetic primary CTA. Copy is
 * CSS-animated so it is visible (and correct) before hydration.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  secondary,
  showCta = true,
  aside,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn("relative isolate overflow-x-clip pt-32 pb-20 md:pt-44 md:pb-28", className)}
    >
      <PageHeroBackdrop />
      <Container className="flex flex-col items-center text-center">
        <div className="anim-rise">
          <Eyebrow live>{eyebrow}</Eyebrow>
        </div>
        <RevealText
          as="h1"
          trigger="mount"
          text={title}
          delay={120}
          stagger={60}
          className="mt-7 max-w-5xl text-display-xl font-semibold text-balance text-fg"
        />
        <p
          className="anim-rise mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-fg-2 md:text-xl"
          style={cssVars({ "--rise-delay": "380ms" })}
        >
          {description}
        </p>
        {showCta ? (
          <div
            className="anim-rise mt-10 flex flex-wrap items-center justify-center gap-3"
            style={cssVars({ "--rise-delay": "500ms" })}
          >
            <Magnetic>
              <ButtonLink href={primaryCta.href} size="lg" withArrow>
                {primaryCta.label}
              </ButtonLink>
            </Magnetic>
            {secondary ? (
              <ButtonLink href={secondary.href} variant="secondary" size="lg">
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        ) : null}
        {aside ? (
          <div className="anim-rise mt-10 w-full" style={cssVars({ "--rise-delay": "600ms" })}>
            {aside}
          </div>
        ) : null}
      </Container>
      {children ? (
        <Container
          className="anim-rise relative mt-14 md:mt-20"
          style={cssVars({ "--rise-delay": "420ms" })}
        >
          {children}
        </Container>
      ) : null}
    </section>
  );
}

/** Blueprint grid + drifting mesh light shared by inner-page heroes. */
export function PageHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,var(--color-fg)_55%,transparent)]"
    >
      <div className="absolute inset-0 bg-blueprint" />
      <div className="absolute -top-[22rem] left-1/2 size-[min(70rem,160vw)] -translate-x-1/2">
        <div className="absolute inset-[10%] animate-mesh-drift rounded-full bg-[radial-gradient(closest-side,var(--color-mesh-1),transparent)] blur-3xl" />
        <div
          className="absolute top-[14%] left-[-8%] size-[55%] animate-mesh-drift rounded-full bg-[radial-gradient(closest-side,var(--color-mesh-2),transparent)] blur-3xl"
          style={cssVars({ "--drift-duration": "26s" })}
        />
        <div
          className="absolute top-[20%] right-[-10%] size-[52%] animate-mesh-drift rounded-full bg-[radial-gradient(closest-side,var(--color-mesh-3),transparent)] blur-3xl [animation-direction:alternate-reverse]"
          style={cssVars({ "--drift-duration": "30s" })}
        />
      </div>
    </div>
  );
}
