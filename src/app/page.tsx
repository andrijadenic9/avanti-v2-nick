import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageTransition } from "@/components/layout/page-transition";
import { StackingSheet } from "@/components/motion/stacking-sheet";
import { AppsGrid } from "@/components/home/apps-grid";
import { Benefits } from "@/components/home/benefits";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero/hero";
import { HomeFaq } from "@/components/home/home-faq";
import { Problem } from "@/components/home/problem";
import { Showcase } from "@/components/home/showcase";
import { SsoHub } from "@/components/home/sso-hub";
import { Testimonials } from "@/components/home/testimonials";
import { UseCases } from "@/components/home/use-cases";

const title = `${siteConfig.name} — SSO, access & work visibility for trucking offices`;
const description =
  "One secure sign-in to every app your trucking office runs on. Avanti Hub brings SSO, 2FA, login alerts, role-based access and automatic work visibility to dispatch, safety, maintenance and accounting.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  // Page-level openGraph/twitter replace the layout's objects, so repeat the shared fields.
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title,
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

/*
 * Home — trucking-office pivot (Dec 2026). Surface rhythm, top to bottom:
 * dark video story (insets into a sheet) · canvas · band · contrast sheet ·
 * stage sheet · canvas · band · canvas · band · canvas. Exactly one
 * screenshot section (Showcase); the hero shows video, not product UI.
 * Two stacking sheets: UseCases rises over the pinned AppsGrid, and FinalCta
 * (running into the Footer) rises over the pinned FAQ.
 */
export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <Problem />
      <SsoHub />
      <Benefits />
      <Showcase />
      <StackingSheet under={<AppsGrid />} surface="band">
        <UseCases />
      </StackingSheet>
      <Testimonials />
      <StackingSheet under={<HomeFaq />} surface="canvas" intoFooter>
        <FinalCta />
      </StackingSheet>
    </PageTransition>
  );
}
