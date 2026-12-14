import { primaryCta } from "@/config/site";
import { hero } from "@/content/home";
import { cssVars } from "@/lib/css";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { MediaSlot } from "@/components/media/media-slot";
import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HomeHeading } from "../home-heading";
import { HubScene } from "./hub-scene";

/**
 * 1 · Hero — the trucking SSO promise beside "the hub in orbit".
 * Copy and illustration both animate in with CSS from first paint (no
 * preloader, no scroll lock); depth parallax joins after hydration.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-x-clip">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-20%] right-[-10%] size-[min(70rem,140vw)] rounded-full bg-[radial-gradient(closest-side,var(--color-mesh-1),transparent)] blur-3xl" />
        <div className="absolute bottom-0 left-0 h-40 w-full bg-linear-to-b from-transparent to-canvas glass:hidden" />
      </div>

      <Container className="grid min-h-[max(100svh,46rem)] items-center gap-6 pt-32 pb-16 lg:grid-cols-12 lg:gap-4 lg:pt-28 lg:pb-20">
        <div className="relative z-10 lg:col-span-5 lg:pb-8">
          <HomeHeading
            as="h1"
            id="hero-title"
            size="xl"
            trigger="mount"
            title={hero.title}
            titleClassName="max-w-[11ch] lg:max-w-[12ch]"
          />

          <p
            className="anim-rise mt-7 max-w-[34rem] text-[1.0625rem] leading-relaxed text-pretty text-fg-2 md:text-lg"
            style={cssVars({ "--rise-delay": "380ms" })}
          >
            {hero.description}
          </p>

          <div
            className="anim-rise mt-9 flex flex-wrap items-center gap-3"
            style={cssVars({ "--rise-delay": "500ms" })}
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
            className="anim-rise mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-fg-muted"
            style={cssVars({ "--rise-delay": "620ms" })}
          >
            {hero.proof.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CheckGlyph size={14} aria-hidden="true" className="text-brand-ink" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-7 lg:-mr-10 xl:-mr-16">
          {/* Code-built illustration. To use a designer render instead, save it to
              /images/slots/home-hero-hub.png and set `src` in src/config/media-slots.ts. */}
          <MediaSlot
            id="home-hero-hub"
            frame="bare"
            priority
            aspectRatio="720/600"
            alt={hero.sceneCaption}
            fallbackComponent={<HubScene />}
            className="mx-auto max-w-[46rem]"
          />
        </div>
      </Container>
    </section>
  );
}
