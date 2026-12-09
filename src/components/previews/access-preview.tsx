"use client";

import { useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { ease, springs } from "@/lib/motion";
import { useTicker } from "@/hooks/use-ticker";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { AvantiLogo } from "@/components/icons/avanti-logo";
import { AccessIcon } from "@/components/icons/pillars/pillar-icons";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { apps } from "@/components/mock/demo-data";
import { AppMonogram, Chip } from "@/components/mock/mock-ui";

const CODE = "482913";
const UNLOCKED = [apps.workspace, apps.portal, apps.fieldOps, apps.docs] as const;

/** 0 = SSO prompt · 1–6 = typing the 2FA code · 7–9 = verified. */
const STEPS = 10;

/** SSO sign-in → 2FA → verified: every connected app unlocks with one login. */
export function AccessPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = usePrefersReducedMotion();
  const tick = useTicker(520, inView && !reduce);
  const step = reduce ? STEPS - 1 : tick % STEPS;
  const stage = step === 0 ? "sso" : step <= CODE.length ? "code" : "verified";

  return (
    <div ref={ref} className="flex h-full flex-col items-center justify-center gap-4 p-4">
      <div className="w-full max-w-60 rounded-2xl border border-line bg-elevated p-4 shadow-elevated">
        <div className="flex items-center gap-2">
          <AvantiLogo className="size-5" />
          <span className="text-[0.75rem] font-semibold">Sign in to Avanti Hub</span>
        </div>

        <div className="relative mt-4 h-[4.5rem]">
          <AnimatePresence mode="wait" initial={false}>
            {stage === "sso" ? (
              <Panel key="sso">
                <span className="flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-brand text-[0.6875rem] font-semibold text-on-brand">
                  <AccessIcon trigger="static" size={13} strokeWidth={2} />
                  Continue with SSO
                </span>
                <span className="mt-2 block text-center text-[0.5625rem] text-fg-muted">
                  Single Sign-On · one identity
                </span>
              </Panel>
            ) : stage === "code" ? (
              <Panel key="code">
                <span className="block text-[0.625rem] font-medium text-fg-2">Two-factor code</span>
                <span className="mt-2 grid grid-cols-6 gap-1">
                  {CODE.split("").map((digit, index) => {
                    const filled = index < step;
                    return (
                      <span
                        key={index}
                        className={cn(
                          "grid h-7 place-items-center rounded-md border font-mono text-[0.75rem] font-semibold transition-colors duration-200",
                          filled
                            ? "border-line-accent bg-brand-tint text-fg"
                            : "border-line text-transparent",
                          index === step && "border-brand",
                        )}
                      >
                        {filled ? digit : "·"}
                      </span>
                    );
                  })}
                </span>
              </Panel>
            ) : (
              <Panel key="verified">
                <span className="flex items-center gap-2">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={springs.bouncy}
                    className="grid size-7 place-items-center rounded-full bg-status-online text-on-brand"
                  >
                    <CheckGlyph size={14} />
                  </motion.span>
                  <span>
                    <span className="block text-[0.6875rem] font-semibold">Verified</span>
                    <span className="block text-[0.5625rem] text-fg-muted">
                      {UNLOCKED.length} apps unlocked
                    </span>
                  </span>
                </span>
                <span className="mt-2.5 flex gap-1.5">
                  {UNLOCKED.map((app, index) => (
                    <motion.span
                      key={app.name}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.07, duration: 0.4, ease: ease.outExpo }}
                    >
                      <AppMonogram label={app.monogram} className="size-6 text-[0.5625rem]" />
                    </motion.span>
                  ))}
                </span>
              </Panel>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5">
        {["OAuth 2.0", "OIDC", "SAML", "2FA"].map((protocol) => (
          <Chip key={protocol} mono tone={protocol === "2FA" ? "brand" : "neutral"}>
            {protocol}
          </Chip>
        ))}
      </div>
    </div>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: ease.outExpo }}
    >
      {children}
    </motion.div>
  );
}
