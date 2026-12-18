import type { Metadata } from "next";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Get Started",
  alternates: { canonical: "/get-started" },
};

/* Temporary /get-started (design-system commit): the form follows. */
export default function GetStartedPage() {
  return (
    <section className="py-24 text-center md:py-32">
      <Container width="narrow">
        <h1 className="fade-up text-title text-balance">Get started with Avanti Hub.</h1>
      </Container>
    </section>
  );
}
