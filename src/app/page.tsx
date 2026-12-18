import type { Metadata } from "next";
import { primaryCta, siteConfig } from "@/config/site";
import { PillLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const title = `${siteConfig.name} — ${siteConfig.tagline}`;

export const metadata: Metadata = {
  title: { absolute: title },
  alternates: { canonical: "/" },
};

/* Temporary Home (design-system commit): the full five-section page follows. */
export default function HomePage() {
  return (
    <section className="py-24 text-center md:py-32">
      <Container width="narrow">
        <h1 className="fade-up text-hero text-balance">The control you have on the road. Now in your office.</h1>
        <div className="fade-up mt-8 flex justify-center" style={{ animationDelay: "160ms" }}>
          <PillLink href={primaryCta.href}>{primaryCta.label}</PillLink>
        </div>
      </Container>
    </section>
  );
}
