import type { Metadata } from "next";
import { TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="py-32 text-center md:py-44">
      <Container width="narrow">
        <h1 className="fade-up text-title text-balance">Page not found.</h1>
        <p className="fade-up mt-5 text-lead text-ink-2" style={{ animationDelay: "80ms" }}>
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <p className="fade-up mt-8 text-lead" style={{ animationDelay: "160ms" }}>
          <TextLink href="/">Back to home</TextLink>
        </p>
      </Container>
    </section>
  );
}
