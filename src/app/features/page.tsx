import type { Metadata } from "next";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Features",
  alternates: { canonical: "/features" },
};

/* Temporary /features (design-system commit): the full page follows. */
export default function FeaturesPage() {
  return (
    <section id="security" className="py-24 text-center md:py-32">
      <Container width="narrow">
        <h1 className="fade-up text-hero text-balance">Everything your office needs. Nothing it doesn&apos;t.</h1>
      </Container>
    </section>
  );
}
