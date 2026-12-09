import type { ReactNode } from "react";
import { cssVars } from "@/lib/css";
import { RevealText } from "@/components/motion/reveal-text";
import { PageHeroBackdrop } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

type FormSplitLayoutProps = {
  eyebrow: string;
  /** H1, supports `*accent*` words. */
  title: string;
  description?: ReactNode;
  /** Grid cells placed with `formSlots` (aside + form). */
  children: ReactNode;
};

/**
 * Split-screen layout shared by /get-started and /contact: value copy on the
 * left, a glass form card on the right. Same ambient backdrop as inner heroes.
 */
export function FormSplitLayout({ eyebrow, title, description, children }: FormSplitLayoutProps) {
  return (
    <section className="relative isolate overflow-x-clip pt-32 pb-24 md:pt-40 md:pb-32">
      <PageHeroBackdrop />
      <Container className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_1fr] xl:gap-x-24">
        <div className="lg:col-start-1 lg:row-start-1 lg:pt-4">
          <div className="anim-rise">
            <Eyebrow live>{eyebrow}</Eyebrow>
          </div>
          <RevealText
            as="h1"
            trigger="mount"
            text={title}
            delay={120}
            stagger={60}
            className="mt-6 text-display-lg font-semibold text-balance text-fg"
          />
          {description ? (
            <p
              className="anim-rise mt-6 max-w-xl text-lg leading-relaxed text-pretty text-fg-2"
              style={cssVars({ "--rise-delay": "380ms" })}
            >
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </Container>
    </section>
  );
}
