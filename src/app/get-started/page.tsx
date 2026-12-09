import type { Metadata } from "next";
import Link from "next/link";
import { getStartedPage } from "@/content/forms";
import { cssVars } from "@/lib/css";
import { FormSplitLayout } from "@/components/forms/form-split-layout";
import { GetStartedForm } from "@/components/forms/get-started-form";
import { formSlots } from "@/components/forms/layout-slots";
import { ClickIcon, LayersIcon } from "@/components/icons/concepts/concept-icons";
import { PeopleIcon } from "@/components/icons/pillars/pillar-icons";
import { PageTransition } from "@/components/layout/page-transition";

export const metadata: Metadata = {
  title: "Get Started Free",
  description:
    "Create your free Avanti Hub workspace in under 10 minutes. Import users and groups directly from Google Workspace—no complex technical setup required.",
  alternates: { canonical: "/get-started" },
};

const ICONS = { sync: PeopleIcon, setup: ClickIcon, visibility: LayersIcon } as const;

export default function GetStartedPage() {
  return (
    <PageTransition>
      <FormSplitLayout eyebrow={getStartedPage.eyebrow} title={getStartedPage.title}>
        {/* On mobile the form comes right after the headline; reassurance follows. */}
        <div className={formSlots.asideAfterForm}>
          <ul className="flex flex-col gap-3">
            {getStartedPage.bullets.map((bullet, index) => {
              const Icon = ICONS[bullet.key];
              return (
                <li
                  key={bullet.key}
                  className="anim-rise flex gap-4 rounded-2xl border border-line bg-glass-subtle p-4 md:p-5"
                  style={cssVars({ "--rise-delay": `${420 + index * 90}ms` })}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                    <Icon size={22} trigger="inView" />
                  </span>
                  <div>
                    <p className="font-semibold text-fg">{bullet.title}</p>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-pretty text-fg-2">{bullet.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="anim-rise mt-8 text-sm text-fg-muted" style={cssVars({ "--rise-delay": "700ms" })}>
            Have questions first?{" "}
            <Link
              href="/contact"
              className="font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand"
            >
              Talk to Our Team
            </Link>
          </p>
        </div>
        <GetStartedForm />
      </FormSplitLayout>
    </PageTransition>
  );
}
