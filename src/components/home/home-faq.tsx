import Link from "next/link";
import { faq } from "@/content/home";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";
import { FaqAccordion } from "@/components/pricing/faq-accordion";
import { ArrowRightIcon } from "@/components/icons/ui/glyphs";
import { HomeHeading } from "./home-heading";

/** 9 · FAQ — heading left, the shared accordion right. */
export function HomeFaq() {
  return (
    <section aria-labelledby="faq-title" className="relative bg-band py-28 md:py-40">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <HomeHeading id="faq-title" title={faq.title} description={faq.description}>
            <Link
              href={faq.contact.href}
              className="group inline-flex items-center gap-1.5 font-medium text-brand-ink"
            >
              {faq.contact.label}
              <ArrowRightIcon
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
          </HomeHeading>
        </div>
        <FadeIn className="lg:col-span-8" delay={0.1}>
          <FaqAccordion items={faq.items} />
        </FadeIn>
      </Container>
    </section>
  );
}
