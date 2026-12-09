import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { MediaSlotId } from "@/config/media-slots";
import { departmentSolutions, industryShowcase, solutionsCta, solutionsHero } from "@/content/solutions";
import { PageTransition } from "@/components/layout/page-transition";
import { MediaSlot } from "@/components/media/media-slot";
import {
  HrPreview,
  ItPreview,
  ManagementPreview,
  OperationsPreview,
} from "@/components/previews/department-previews";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { SubNav } from "@/components/sections/sub-nav";
import { DepartmentDeepDive } from "@/components/solutions/department-deep-dive";
import { IndustryExplorer } from "@/components/solutions/industry-explorer";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Solutions",
  description: solutionsHero.description,
  alternates: { canonical: "/solutions" },
};

type DepartmentKey = (typeof departmentSolutions)[number]["key"];

const VISUALS: Record<DepartmentKey, { slot: MediaSlotId; preview: ReactNode; alt: string }> = {
  hr: {
    slot: "solutions-hr",
    preview: <HrPreview />,
    alt: "Employee profile synced from Google Workspace with lifecycle steps, reporting lines, headcount by department and company holidays.",
  },
  operations: {
    slot: "solutions-operations",
    preview: <OperationsPreview />,
    alt: "Live availability board with online, idle, offline and absent statuses and a timeline of active shifts.",
  },
  it: {
    slot: "solutions-it",
    preview: <ItPreview />,
    alt: "SSO and 2FA policy switches, a role-based access matrix and a real-time security alert.",
  },
  management: {
    slot: "solutions-executives",
    preview: <ManagementPreview />,
    alt: "Executive view of who is working, who is absent, approvals due today and software usage by team.",
  },
};

const NAV = [
  ...departmentSolutions.map((dept) => ({ id: dept.id, label: dept.nav })),
  { id: industryShowcase.id, label: "Industries" },
];

export default function SolutionsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow={solutionsHero.eyebrow}
        title={solutionsHero.title}
        description={solutionsHero.description}
      />

      <div className="relative">
        <SubNav items={NAV} label="Solutions" />

        {departmentSolutions.map((dept, index) => {
          const visual = VISUALS[dept.key];
          return (
            <DepartmentDeepDive
              key={dept.id}
              id={dept.id}
              index={index + 1}
              label={dept.label}
              tagline={dept.tagline}
              pain={dept.pain}
              helps={dept.helps}
              reverse={index % 2 === 1}
              visual={
                /* Screenshot slot: add /public/images/slots/<slot-id>.png (solutions-hr, solutions-operations, solutions-it, solutions-executives), then set its `src` in src/config/media-slots.ts */
                <MediaSlot
                  id={visual.slot}
                  aspectRatio={{ base: "4/5", sm: "16/11" }}
                  alt={visual.alt}
                  fallbackComponent={<div className="@container h-full">{visual.preview}</div>}
                />
              }
            />
          );
        })}

        <section
          id={industryShowcase.id}
          aria-labelledby="industries-title"
          className="relative scroll-mt-36 py-20 md:py-28"
        >
          <Container>
            <SectionHeading
              id="industries-title"
              eyebrow={industryShowcase.eyebrow}
              title={industryShowcase.title}
              className="mb-12"
            />
            <IndustryExplorer />
          </Container>
        </section>
      </div>

      <CtaBanner id="solutions-cta" title={solutionsCta.title} secondary={solutionsCta.secondary} />
    </PageTransition>
  );
}
