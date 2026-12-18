import { hero } from "@/content/home";
import { primaryCta } from "@/config/site";
import { MediaSlot } from "@/components/media/media-slot";
import { PillLink, TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { OrgMapVisual } from "@/components/visuals/org-map-visual";

/** Centered mission headline, one pill, a quiet video link, the hero visual
    (the org map, until a screenshot is set on the `home-hero` slot). */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-16 pb-24 text-center sm:pt-24 md:pb-32">
      <Container width="narrow">
        <h1 id="hero-title" className="fade-up text-hero text-balance">
          {hero.title}
        </h1>
        <p
          className="fade-up mx-auto mt-6 max-w-[44rem] text-lead text-balance text-ink-2"
          style={{ animationDelay: "80ms" }}
        >
          {hero.description}
        </p>
        <div
          className="fade-up mt-9 flex flex-col items-center justify-center gap-x-8 gap-y-5 sm:flex-row"
          style={{ animationDelay: "160ms" }}
        >
          <PillLink href={primaryCta.href}>{primaryCta.label}</PillLink>
          <TextLink href={hero.videoLink.href} className="text-[1.0625rem]">
            {hero.videoLink.label}
          </TextLink>
        </div>
      </Container>

      <Container className="fade-up mt-14 sm:mt-20" style={{ animationDelay: "240ms" }}>
        <MediaSlot id="home-hero" priority fallback={<OrgMapVisual />} className="rounded-card" />
      </Container>
    </section>
  );
}
