import type { Route } from "next";
import { closingCta } from "@/content/home";
import { primaryCta } from "@/config/site";
import { PillLink, TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

type ClosingCtaProps = {
  /** The quiet link next to the pill (Home → features, /features → overview). */
  link: { label: string; href: Route };
};

/** "Keep it simple." One pill and one quiet link. Shared by Home and /features. */
export function ClosingCta({ link }: ClosingCtaProps) {
  return (
    <section aria-labelledby="closing-title" className="py-28 text-center md:py-40">
      <Container width="narrow">
        <Reveal>
          <h2 id="closing-title" className="text-hero text-balance">
            {closingCta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[36rem] text-lead text-balance text-ink-2">
            {closingCta.description}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-x-8 gap-y-5 sm:flex-row">
            <PillLink href={primaryCta.href}>{primaryCta.label}</PillLink>
            <TextLink href={link.href} className="text-[1.0625rem]">
              {link.label}
            </TextLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
