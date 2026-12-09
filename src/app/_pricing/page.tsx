/* ==========================================================================
   /pricing — DISABLED (kept intact, not deleted).
   The `_` prefix makes `app/_pricing` a Next.js private folder, so this page
   is excluded from routing and the static export, while still type-checked.
   To re-enable:
     1. Rename `src/app/_pricing` → `src/app/pricing`.
     2. Re-add { label: "Pricing", href: "/pricing" } to `mainNav` and the
        footer "Company" column, and `/pricing` to `publicPages` (sitemap)
        in `src/config/site.ts`.
   ========================================================================== */

import type { Metadata } from "next";
import type { Route } from "next";
import { finalCta } from "@/content/home";
import { consolidation, faq, pricingHero } from "@/content/pricing";
import { PageTransition } from "@/components/layout/page-transition";
import { FadeIn } from "@/components/motion/fade-in";
import { FaqAccordion } from "@/components/pricing/faq-accordion";
import { PricingPlans } from "@/components/pricing/pricing-plans";
import { SavingsStrip } from "@/components/pricing/savings-strip";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "One transparent platform instead of five separate subscriptions. Create your free workspace in under 10 minutes and scale smoothly as your teams, departments, and connected applications grow.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <PageTransition>
      {/* The billing toggle lives directly below, inside <PricingPlans/>. */}
      <PageHero
        eyebrow={pricingHero.eyebrow}
        title={pricingHero.title}
        description={pricingHero.description}
        showCta={false}
        className="pb-10 md:pb-14"
      />

      <PricingPlans />

      <Section id="consolidation" aria-labelledby="consolidation-title" className="pt-0 md:pt-0">
        <Container>
          <SectionHeading
            id="consolidation-title"
            eyebrow={consolidation.eyebrow}
            title={consolidation.title}
            align="center"
            className="mx-auto"
          />
          <FadeIn className="mt-12 md:mt-16">
            <SavingsStrip />
          </FadeIn>
        </Container>
      </Section>

      <Section id="faq" aria-labelledby="faq-title">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
          </div>
          <FadeIn>
            <FaqAccordion items={faq.items} />
          </FadeIn>
        </Container>
      </Section>

      <CtaBanner
        id="pricing-cta"
        title={finalCta.title}
        description={finalCta.description}
        secondary={{ label: "Talk to Our Team", href: "/contact" as Route }}
      />
    </PageTransition>
  );
}
