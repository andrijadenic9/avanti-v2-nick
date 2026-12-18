import type { Metadata } from "next";
import { featureSections, featuresHero } from "@/content/features";
import { siteConfig } from "@/config/site";
import { Faq } from "@/components/features/faq";
import { FeatureSection } from "@/components/features/feature-section";
import { SetupSteps } from "@/components/features/setup-steps";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Container } from "@/components/ui/container";

const description =
  "Single sign-on and identity provider, one-click access control and offboarding, team and office management, and security you can see: 2FA, trusted devices, login alerts and a full audit log.";

export const metadata: Metadata = {
  title: "Features",
  description,
  alternates: { canonical: "/features" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `Features · ${siteConfig.name}`,
    description,
    url: "/features",
    locale: "en_US",
  },
};

/* /features: a calm hero, four capability sections (alternating sides and
   backgrounds), then how setup works and common questions sharing one
   surface band, then the shared closing CTA. Bands: canvas → surface →
   canvas → surface → canvas → surface (setup + FAQ) → canvas → surface Footer. */
export default function FeaturesPage() {
  return (
    <>
      <section
        aria-labelledby="features-title"
        className="pt-16 pb-20 text-center sm:pt-24 md:pb-24"
      >
        <Container width="narrow">
          <h1 id="features-title" className="fade-up text-hero text-balance">
            {featuresHero.title}
          </h1>
          <p
            className="fade-up mx-auto mt-6 max-w-[40rem] text-lead text-balance text-ink-2"
            style={{ animationDelay: "80ms" }}
          >
            {featuresHero.description}
          </p>
          <nav
            aria-label="On this page"
            className="fade-up mt-10"
            style={{ animationDelay: "160ms" }}
          >
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
              {featureSections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-[1.0625rem] text-link decoration-1 underline-offset-4 hover:underline"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {featureSections.map((section, index) => (
        <FeatureSection
          key={section.id}
          section={section}
          reverse={index % 2 === 1}
          surface={index % 2 === 0}
        />
      ))}

      <SetupSteps />
      <Faq />

      <ClosingCta link={{ label: "Back to overview", href: "/" }} />
    </>
  );
}
