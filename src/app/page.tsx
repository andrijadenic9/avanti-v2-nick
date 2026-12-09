import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { finalCta } from "@/content/home";
import { PageTransition } from "@/components/layout/page-transition";
import { BreakingPoint } from "@/components/home/breaking-point";
import { BusinessImpact } from "@/components/home/business-impact";
import { Complexity } from "@/components/home/complexity";
import { DepartmentSwitcher } from "@/components/home/department-switcher";
import { Hero } from "@/components/home/hero";
import { Industries } from "@/components/home/industries";
import { OneEmployee } from "@/components/home/one-employee/one-employee";
import { PillarsBento } from "@/components/home/pillars-bento";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — ${siteConfig.tagline}` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <BreakingPoint />
      <Complexity />
      <PillarsBento />
      <OneEmployee />
      <DepartmentSwitcher />
      <Industries />
      <BusinessImpact />
      <CtaBanner
        title={finalCta.title}
        description={finalCta.description}
        secondary={finalCta.secondaryCta}
      />
    </PageTransition>
  );
}
