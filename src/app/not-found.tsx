import type { Metadata } from "next";
import { primaryCta } from "@/config/site";
import { RevealText } from "@/components/motion/reveal-text";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="bg-blueprint pointer-events-none absolute inset-0 -z-10" />
      <Container className="flex min-h-[82svh] flex-col justify-center pt-36 pb-24">
        <p className="font-mono text-eyebrow text-brand uppercase">Error 404</p>
        <RevealText
          as="h1"
          trigger="mount"
          text="This page isn't on the *org chart.*"
          className="mt-7 max-w-4xl text-display-xl font-semibold text-balance text-fg"
        />
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-fg-2">
          The link may be outdated, or the page may have moved to a new team. Let&apos;s get you
          back on track.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="secondary" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href={primaryCta.href} size="lg" withArrow>
            {primaryCta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
