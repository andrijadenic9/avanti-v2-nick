import type { ComponentType } from "react";
import type { Metadata } from "next";
import { primaryCta } from "@/config/site";
import {
  auditTrail,
  integrations,
  protocols,
  securityHero,
  securityPillars,
  type SecurityPillarKey,
} from "@/content/security";
import { AuditFeed } from "@/components/demos/audit/audit-feed";
import { SsoBeam } from "@/components/demos/sso-beam/sso-beam";
import type { IconProps } from "@/components/icons/icon-base";
import { KeyIcon, UserAlertIcon } from "@/components/icons/concepts/concept-icons";
import { AccessIcon, AppsIcon, PeopleIcon } from "@/components/icons/pillars/pillar-icons";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { PageTransition } from "@/components/layout/page-transition";
import { MediaSlot } from "@/components/media/media-slot";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Magnetic } from "@/components/motion/magnetic";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { PageHero } from "@/components/sections/page-hero";
import {
  IntegrationsOrbit,
  PillarVisual,
  ProtocolPreview,
} from "@/components/security/security-visuals";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Security & Integrations",
  description: securityHero.description,
  alternates: { canonical: "/security-integrations" },
};

const PILLAR_ICONS: Record<SecurityPillarKey, ComponentType<IconProps>> = {
  sso: KeyIcon,
  "2fa": AccessIcon,
  rbac: PeopleIcon,
  alerts: UserAlertIcon,
};

export default function SecurityIntegrationsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow={securityHero.eyebrow}
        title={securityHero.title}
        description={securityHero.description}
      >
        {/* Screenshot slot: add /public/images/slots/security-architecture-beam.png, then set its `src` in src/config/media-slots.ts */}
        <MediaSlot
          id="security-architecture-beam"
          priority
          aspectRatio={{ base: "3/5", sm: "4/5", md: "16/10" }}
          alt="Security architecture: Google Workspace syncs people into Avanti Hub, where SSO, 2FA, role-based access and the audit trail protect access to external and internal custom apps."
          fallbackComponent={<SsoBeam variant="architecture" />}
        />
      </PageHero>

      {/* Security pillars -------------------------------------------------- */}
      <Section id="security-pillars" aria-label="Security pillars" className="pt-8 md:pt-12">
        <Container>
          <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {securityPillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[pillar.key];
              return (
                <StaggerItem as="li" key={pillar.key}>
                  <SpotlightCard className="flex h-full flex-col gap-5 p-6">
                    <span className="flex items-center justify-between">
                      <span className="grid size-12 place-items-center rounded-2xl bg-brand-tint text-brand">
                        <Icon trigger="parent" size={24} />
                      </span>
                      <span className="font-mono text-xs text-fg-muted">0{index + 1}</span>
                    </span>
                    <span>
                      <h2 className="text-lg font-semibold tracking-[-0.02em] text-fg">{pillar.title}</h2>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-pretty text-fg-2">{pillar.text}</p>
                    </span>
                    <span className="mt-auto">
                      <PillarVisual pillar={pillar.key} />
                    </span>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </Section>

      {/* Protocols --------------------------------------------------------- */}
      <Section id="protocols" aria-labelledby="protocols-title">
        <Container>
          <SectionHeading id="protocols-title" eyebrow={protocols.eyebrow} title={protocols.title} />
          <Stagger as="ul" className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-3">
            {protocols.cards.map((card) => (
              <StaggerItem as="li" key={card.key}>
                <SpotlightCard className="flex h-full flex-col p-6 md:p-7">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line-accent bg-brand-tint px-3 py-1 font-mono text-xs font-semibold text-brand">
                    <span className="size-1.5 rounded-full bg-brand" />
                    {card.name}
                  </span>
                  <p className="mt-5 text-lg leading-relaxed text-pretty text-fg">{card.text}</p>
                  <div className="mt-auto pt-8">
                    <ProtocolPreview protocol={card.key} />
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Integrations ------------------------------------------------------ */}
      <Section id="integrations" aria-labelledby="integrations-title">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                id="integrations-title"
                eyebrow={integrations.eyebrow}
                title={integrations.title}
                size="md"
              />
              <Stagger as="ul" className="mt-10 flex flex-col">
                {integrations.pillars.map((pillar, index) => {
                  const Icon = index === 0 ? PeopleIcon : index === 1 ? AppsIcon : KeyIcon;
                  return (
                    <StaggerItem
                      as="li"
                      key={pillar.key}
                      className="flex gap-4 border-t border-line py-6 last:border-b"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-tint text-brand">
                        <Icon trigger="inView" size={22} />
                      </span>
                      <span>
                        <h3 className="font-semibold tracking-[-0.01em] text-fg">{pillar.title}</h3>
                        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-pretty text-fg-2">
                          {pillar.text}
                        </p>
                      </span>
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </div>
            <FadeIn className="lg:col-span-7">
              {/* Screenshot slot: add /public/images/slots/security-integrations-hub.png, then set its `src` in src/config/media-slots.ts */}
              <MediaSlot
                id="security-integrations-hub"
                aspectRatio={{ base: "4/5", sm: "1/1", lg: "6/5" }}
                alt="Integration map: Google Workspace syncs into the Avanti Hub core, surrounded by external web applications and internal custom applications connected via OAuth 2.0, OIDC and SAML."
                fallbackComponent={<IntegrationsOrbit />}
              />
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* Audit trail ------------------------------------------------------- */}
      <Section id="audit-trail" aria-labelledby="audit-title">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <FadeIn className="order-2 lg:order-1 lg:col-span-7">
              {/* Screenshot slot: add /public/images/slots/security-audit-trail.png, then set its `src` in src/config/media-slots.ts */}
              <MediaSlot
                id="security-audit-trail"
                aspectRatio={{ base: "4/5", sm: "5/4" }}
                alt="Searchable, timestamped audit trail of sign-ins, role changes, app access and organizational updates, with a security alert."
                fallbackComponent={<AuditFeed title="Audit trail" />}
              />
            </FadeIn>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <SectionHeading
                id="audit-title"
                eyebrow={auditTrail.eyebrow}
                title={auditTrail.title}
                description={auditTrail.text}
                size="md"
              />
              <FadeIn delay={0.2} className="mt-8 flex flex-col gap-2 text-[0.9375rem] text-fg-2">
                {["Access history", "Permission updates", "Operational changes"].map((item) => (
                  <span key={item} className="flex items-center gap-2.5">
                    <span className="grid size-5 place-items-center rounded-full bg-brand-tint text-brand">
                      <CheckGlyph size={11} />
                    </span>
                    {item}
                  </span>
                ))}
              </FadeIn>
              <FadeIn delay={0.25} className="mt-10 flex flex-wrap gap-3">
                <Magnetic>
                  <ButtonLink href={primaryCta.href} size="lg" withArrow>
                    {primaryCta.label}
                  </ButtonLink>
                </Magnetic>
                <ButtonLink href={auditTrail.secondary.href} variant="secondary" size="lg">
                  {auditTrail.secondary.label}
                </ButtonLink>
              </FadeIn>
            </div>
          </div>
        </Container>
      </Section>
    </PageTransition>
  );
}
