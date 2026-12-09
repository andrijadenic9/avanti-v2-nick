import type { Metadata } from "next";
import { primaryCta } from "@/config/site";
import { modules, onboarding, platformHero } from "@/content/platform";
import { finalCta } from "@/content/home";
import { AdoptionMatrix } from "@/components/demos/adoption/adoption-matrix";
import { AuditFeed } from "@/components/demos/audit/audit-feed";
import { OrgWorkspace } from "@/components/demos/org-chart/org-workspace";
import { ReportCenter } from "@/components/demos/reports/report-center";
import { SsoBeam } from "@/components/demos/sso-beam/sso-beam";
import { ShiftBoard } from "@/components/demos/workforce/shift-board";
import {
  AccessIcon,
  ActivityIcon,
  AppsIcon,
  PeopleIcon,
  ReportsIcon,
  WorkforceIcon,
} from "@/components/icons/pillars/pillar-icons";
import { PageTransition } from "@/components/layout/page-transition";
import { FadeIn } from "@/components/motion/fade-in";
import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button";
import { MediaSlot } from "@/components/media/media-slot";
import { OnboardingStepper } from "@/components/platform/onboarding-stepper";
import { FeatureModule } from "@/components/sections/feature-module";
import { PageHero } from "@/components/sections/page-hero";
import { SubNav } from "@/components/sections/sub-nav";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Platform",
  description: `${platformHero.description} People, SSO & 2FA, applications, workforce, automatic activity and reporting in one workspace.`,
  alternates: { canonical: "/platform" },
};

const NAV = [modules.org, modules.access, modules.apps, modules.workforce, modules.activity, modules.reports].map(
  (module) => ({ id: module.id, label: module.nav }),
);

export default function PlatformPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow={platformHero.eyebrow}
        title={platformHero.title}
        description={platformHero.description}
      />

      <div className="relative">
        <SubNav items={NAV} label="Platform modules" />

        <FeatureModule
          id={modules.org.id}
          index={1}
          layout="stacked"
          eyebrow={modules.org.eyebrow}
          title={modules.org.title}
          description={modules.org.description}
          capabilities={modules.org.capabilities}
          icon={<PeopleIcon trigger="inView" size={26} />}
          visual={
            /* Screenshot slot: add /public/images/slots/platform-org-chart.png, then set its `src` in src/config/media-slots.ts */
            <MediaSlot
              id="platform-org-chart"
              aspectRatio={{ base: "3/4", sm: "4/3", lg: "16/8" }}
              alt="Interactive org chart: drag an employee from Sales to IT Operations and watch the team lead, hierarchy and app access update; a Departments view shows each leader above their team."
              fallbackComponent={<OrgWorkspace />}
            />
          }
        />

        <FeatureModule
          id={modules.access.id}
          index={2}
          layout="stacked"
          eyebrow={modules.access.eyebrow}
          title={modules.access.title}
          description={modules.access.description}
          capabilities={modules.access.capabilities}
          icon={<AccessIcon trigger="inView" size={26} />}
          visual={
            /* Screenshot slot: add /public/images/slots/platform-sso-flow.png, then set its `src` in src/config/media-slots.ts */
            <MediaSlot
              id="platform-sso-flow"
              aspectRatio={{ base: "3/5", sm: "4/5", md: "16/10" }}
              alt="Authentication flow: users sync from Google Workspace, an employee signs in once with SSO and 2FA, the Avanti Hub core issues a token via OAuth 2.0, OIDC or SAML, and access opens to external and internal apps."
              fallbackComponent={<SsoBeam variant="flow" />}
            />
          }
        />

        <FeatureModule
          id={modules.apps.id}
          index={3}
          eyebrow={modules.apps.eyebrow}
          title={modules.apps.title}
          description={modules.apps.description}
          capabilities={modules.apps.capabilities}
          icon={<AppsIcon trigger="inView" size={26} />}
          visual={
            /* Screenshot slot: add /public/images/slots/platform-app-adoption.png, then set its `src` in src/config/media-slots.ts */
            <MediaSlot
              id="platform-app-adoption"
              aspectRatio={{ base: "3/5", sm: "5/4" }}
              alt="Adoption heatmap comparing assigned seats with active use for six applications across Sales, Operations, IT and Finance."
              fallbackComponent={<AdoptionMatrix />}
            />
          }
        />

        <FeatureModule
          id={modules.workforce.id}
          index={4}
          reverse
          eyebrow={modules.workforce.eyebrow}
          title={modules.workforce.title}
          description={modules.workforce.description}
          capabilities={modules.workforce.capabilities}
          icon={<WorkforceIcon trigger="inView" size={26} />}
          visual={
            /* Screenshot slot: add /public/images/slots/platform-workforce-shifts.png, then set its `src` in src/config/media-slots.ts */
            <MediaSlot
              id="platform-workforce-shifts"
              aspectRatio={{ base: "9/16", sm: "5/4" }}
              alt="Live shift progress with remaining work time per employee, and leave requests you can approve in one click."
              fallbackComponent={<ShiftBoard />}
            />
          }
        />

        <FeatureModule
          id={modules.activity.id}
          index={5}
          eyebrow={modules.activity.eyebrow}
          title={modules.activity.title}
          description={modules.activity.description}
          capabilities={modules.activity.capabilities}
          icon={<ActivityIcon trigger="inView" size={26} />}
          visual={
            /* Screenshot slot: add /public/images/slots/platform-activity-audit.png, then set its `src` in src/config/media-slots.ts */
            <MediaSlot
              id="platform-activity-audit"
              aspectRatio={{ base: "4/5", sm: "5/4" }}
              alt="Live activity log with timestamped sign-ins, role changes and app access events, filters, search and a security alert notification."
              fallbackComponent={<AuditFeed />}
            />
          }
        />

        <FeatureModule
          id={modules.reports.id}
          index={6}
          layout="stacked"
          eyebrow={modules.reports.eyebrow}
          title={modules.reports.title}
          description={modules.reports.description}
          capabilities={modules.reports.capabilities}
          icon={<ReportsIcon trigger="inView" size={26} />}
          visual={
            /* Screenshot slot: add /public/images/slots/platform-report-center.png, then set its `src` in src/config/media-slots.ts */
            <MediaSlot
              id="platform-report-center"
              aspectRatio={{ base: "3/5", sm: "4/3", lg: "16/8" }}
              alt="Report Center with active employees, average weekly score, application reach and approvals due, team performance bars and an organization trend."
              fallbackComponent={<ReportCenter />}
            />
          }
        />
      </div>

      <Section id="onboarding" aria-labelledby="onboarding-title">
        <Container>
          <SectionHeading
            id="onboarding-title"
            eyebrow={onboarding.eyebrow}
            title={onboarding.title}
            className="mb-14 md:mb-20"
          />
          <OnboardingStepper />
          <FadeIn className="mt-14 flex flex-wrap items-center justify-center gap-3 md:mt-20">
            <Magnetic>
              <ButtonLink href={primaryCta.href} size="lg" withArrow>
                {primaryCta.label}
              </ButtonLink>
            </Magnetic>
            <ButtonLink href={finalCta.secondaryCta.href} variant="secondary" size="lg">
              {finalCta.secondaryCta.label}
            </ButtonLink>
          </FadeIn>
        </Container>
      </Section>
    </PageTransition>
  );
}
