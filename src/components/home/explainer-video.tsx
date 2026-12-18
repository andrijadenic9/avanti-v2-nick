import { explainer } from "@/content/home";
import { VideoSlot } from "@/components/media/video-slot";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/ui/section-intro";

/** The explainer walkthrough (target of the hero's "Watch the video ›"). */
export function ExplainerVideo() {
  return (
    <section id="video" aria-labelledby="video-title" className="bg-surface py-24 md:py-32">
      <Container>
        <SectionIntro
          id="video-title"
          title={explainer.title}
          description={explainer.description}
        />
        <Reveal className="mt-12 md:mt-16">
          <VideoSlot id="home-explainer" tone="canvas" />
        </Reveal>
      </Container>
    </section>
  );
}
