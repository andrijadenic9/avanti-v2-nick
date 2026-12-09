"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion } from "motion/react";
import { PRICING, annualSavingsLabel, pricePerMonth, type Billing } from "@/config/pricing";
import { primaryCta } from "@/config/site";
import { plans, type PlanKey } from "@/content/pricing";
import { cn } from "@/lib/cn";
import { ease, springs } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { Magnetic } from "@/components/motion/magnetic";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const MONTHLY: Partial<Record<PlanKey, number>> = {
  starter: PRICING.starter.monthly,
  growth: PRICING.growth.monthly,
};

/** Billing toggle + the three plan cards (Growth highlighted). */
export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("annual");

  return (
    <section aria-label="Plans" className="relative pb-24 md:pb-32">
      <Container>
        <div className="flex justify-center">
          <div role="radiogroup" aria-label="Billing cycle" className="flex rounded-full glass p-1.5">
            {(["monthly", "annual"] as const).map((cycle) => {
              const active = billing === cycle;
              return (
                <button
                  key={cycle}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setBilling(cycle)}
                  className={cn(
                    "relative isolate flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-300",
                    active ? "text-on-brand" : "text-fg-2 hover:text-fg",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="billing-pill"
                      transition={springs.snappy}
                      className="absolute inset-0 -z-10 rounded-full bg-brand shadow-brand"
                    />
                  ) : null}
                  {cycle === "monthly" ? "Monthly" : "Annual"}
                  {cycle === "annual" ? (
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[0.6875rem] transition-colors duration-300",
                        active ? "bg-on-brand/20 text-on-brand" : "bg-brand-tint text-brand",
                      )}
                    >
                      {annualSavingsLabel}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan, index) => {
            const featured = plan.key === "growth";
            const monthly = MONTHLY[plan.key];
            return (
              <motion.li
                key={plan.key}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.8, ease: ease.outExpo, delay: index * 0.08 }}
                className={cn(featured && "lg:-my-4")}
              >
                <SpotlightCard
                  className={cn(
                    "relative flex h-full flex-col p-7 md:p-8",
                    featured && "border-brand shadow-glow",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-xl font-semibold tracking-[-0.02em] text-fg">{plan.name}</h2>
                    {"badge" in plan ? (
                      <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-on-brand shadow-brand">
                        {plan.badge}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 min-h-12 text-[0.9375rem] leading-relaxed text-pretty text-fg-2">
                    {plan.tagline}
                  </p>

                  <div className="mt-7 flex min-h-20 flex-col justify-end">
                    {monthly !== undefined ? (
                      <>
                        <p className="flex items-baseline gap-1.5">
                          <span className="text-display-md font-semibold tracking-[-0.04em] text-fg tabular-nums">
                            {PRICING.currencySymbol}
                            <AnimatedPrice value={pricePerMonth(monthly, billing)} />
                          </span>
                          <span className="text-sm text-fg-muted">{PRICING.unit}</span>
                        </p>
                        <p className="mt-1 h-5 text-[0.8125rem] text-fg-muted">
                          {billing === "annual" ? (
                            <>
                              Billed annually ·{" "}
                              <span className="line-through">
                                {PRICING.currencySymbol}
                                {monthly}
                              </span>{" "}
                              monthly
                            </>
                          ) : (
                            "Billed monthly"
                          )}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-display-md font-semibold tracking-[-0.04em] text-fg">
                          {PRICING.enterprise.label}
                        </p>
                        <p className="mt-1 h-5 text-[0.8125rem] text-fg-muted">Tailored to your organization</p>
                      </>
                    )}
                  </div>

                  <div className="mt-7 flex flex-col gap-2.5">
                    {featured ? (
                      <Magnetic className="flex">
                        <ButtonLink href={primaryCta.href} size="lg" withArrow className="w-full">
                          {primaryCta.label}
                        </ButtonLink>
                      </Magnetic>
                    ) : (
                      <ButtonLink
                        href={primaryCta.href}
                        size="lg"
                        variant={plan.key === "enterprise" ? "primary" : "secondary"}
                        withArrow
                        className="w-full"
                      >
                        {primaryCta.label}
                      </ButtonLink>
                    )}
                    {"secondary" in plan ? (
                      <ButtonLink href={plan.secondary.href} variant="ghost" size="md" className="w-full">
                        {plan.secondary.label}
                      </ButtonLink>
                    ) : null}
                  </div>

                  <div className="mt-8 border-t border-line pt-6">
                    <p className="text-sm font-semibold text-fg">{plan.includesLead}</p>
                    <ul className="mt-4 flex flex-col gap-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex gap-3 text-[0.9375rem] leading-snug text-fg-2">
                          <span
                            className={cn(
                              "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                              featured ? "bg-brand text-on-brand" : "bg-brand-tint text-brand",
                            )}
                          >
                            <CheckGlyph size={11} />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

function format(value: number, decimals: number) {
  return value.toFixed(decimals);
}

/** Price that morphs (counts) between billing cycles. Writes text directly — no re-renders per frame. */
function AnimatedPrice({ value }: { value: number }) {
  const node = useRef<HTMLSpanElement>(null);
  const current = useRef(value);
  const reduce = usePrefersReducedMotion();
  const decimals = Number.isInteger(value) ? 0 : 2;

  useEffect(() => {
    const el = node.current;
    if (!el) return;
    if (reduce || current.current === value) {
      current.current = value;
      el.textContent = format(value, decimals);
      return;
    }
    const controls = animate(current.current, value, {
      duration: 0.7,
      ease: ease.outExpo,
      onUpdate: (latest) => {
        current.current = latest;
        el.textContent = format(latest, decimals);
      },
    });
    return () => controls.stop();
  }, [value, decimals, reduce]);

  return <span ref={node}>{format(value, decimals)}</span>;
}
