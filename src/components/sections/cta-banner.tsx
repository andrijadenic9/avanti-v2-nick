import type { Route } from "next";
import type { ReactNode } from "react";
import { primaryCta } from "@/config/site";
import { cssVars } from "@/lib/css";
import { AvantiLogo } from "@/components/icons/avanti-logo";
import { FadeIn } from "@/components/motion/fade-in";
import { Magnetic } from "@/components/motion/magnetic";
import { RevealText } from "@/components/motion/reveal-text";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

type CtaBannerProps = {
  /** Supports `*accent*` words. */
  title: string;
  description?: ReactNode;
  secondary?: { label: string; href: Route };
  id?: string;
};

/**
 * Closing call-to-action used across pages: a luminous glass slab with
 * drifting mesh light, a giant emblem watermark and the magnetic primary CTA.
 */
export function CtaBanner({ title, description, secondary, id = "cta" }: CtaBannerProps) {
  return (
    <section aria-labelledby={`${id}-title`} className="relative py-16 md:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] glass px-6 py-20 text-center sm:px-12 md:rounded-[2.5rem] md:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-blueprint [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,var(--color-fg),transparent)]" />
            <div className="absolute -top-1/2 left-[-10%] size-[80%] animate-mesh-drift rounded-full bg-[radial-gradient(closest-side,var(--color-mesh-1),transparent)] blur-3xl" />
            <div
              className="absolute -right-[10%] -bottom-1/2 size-[75%] animate-mesh-drift rounded-full bg-[radial-gradient(closest-side,var(--color-mesh-2),transparent)] blur-3xl [animation-direction:alternate-reverse]"
              style={cssVars({ "--drift-duration": "28s" })}
            />
            <AvantiLogo
              variant="mark"
              tone="current"
              className="absolute top-1/2 left-1/2 size-[40rem] -translate-1/2 text-fg opacity-[0.04]"
            />
          </div>

          <RevealText
            id={`${id}-title`}
            as="h2"
            text={title}
            className="mx-auto max-w-4xl text-display-lg font-semibold text-balance text-fg"
          />
          {description ? (
            <FadeIn
              as="p"
              delay={0.15}
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-fg-2"
            >
              {description}
            </FadeIn>
          ) : null}
          <FadeIn delay={0.25} className="mt-10 flex flex-wrap items-center justify-center gap-3">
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
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
