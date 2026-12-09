import type { Metadata } from "next";
import { PageTransition } from "@/components/layout/page-transition";
import { Playground } from "./playground";

// Dev-only gallery of design-system primitives. The `.dev.tsx` extension is
// only registered by `next dev` (see next.config.ts), so production builds
// never emit this route.
export const metadata: Metadata = {
  title: "Playground",
  robots: { index: false, follow: false },
};

export default function PlaygroundPage() {
  return (
    <PageTransition>
      <Playground />
    </PageTransition>
  );
}
