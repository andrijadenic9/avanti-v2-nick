import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { UnlinkIcon } from "@/components/icons/concepts/concept-icons";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

type DepartmentDeepDiveProps = {
  id: string;
  index: number;
  label: string;
  /** H2 — supports `*accent*` words. */
  tagline: string;
  pain: string;
  helps: readonly string[];
  /** The department showcase — a <MediaSlot/>. */
  visual: ReactNode;
  reverse?: boolean;
};

/** One alternating department deep-dive: the pain, how Avanti Hub helps, and a live preview. */
export function DepartmentDeepDive({
  id,
  index,
  label,
  tagline,
  pain,
  helps,
  visual,
  reverse = false,
}: DepartmentDeepDiveProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className="relative scroll-mt-36 py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className={cn("lg:col-span-5", reverse && "lg:order-2")}>
            <SectionHeading
              id={titleId}
              eyebrow={`${String(index).padStart(2, "0")} · ${label}`}
              title={tagline}
              size="md"
            />

            <FadeIn delay={0.1} className="mt-10 rounded-2xl border border-dashed border-line-strong p-5">
              <p className="flex items-center gap-2 font-mono text-eyebrow text-fg-muted uppercase">
                <UnlinkIcon trigger="inView" size={16} className="text-status-absent" />
                Pain solved
              </p>
              <p className="mt-3 leading-relaxed text-pretty text-fg-2">{pain}</p>
            </FadeIn>

            <p className="mt-8 font-mono text-eyebrow text-fg-muted uppercase">How Avanti Hub helps</p>
            <Stagger as="ul" each={0.05} className="mt-4 flex flex-wrap gap-2">
              {helps.map((item) => (
                <StaggerItem
                  as="li"
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-line-accent bg-brand-tint/50 px-3 py-1.5 text-[0.875rem] text-fg"
                >
                  <CheckGlyph size={13} className="text-brand" />
                  {item}
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <FadeIn className={cn("lg:col-span-7", reverse && "lg:order-1")}>{visual}</FadeIn>
        </div>
      </Container>
    </section>
  );
}
