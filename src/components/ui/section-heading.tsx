import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FadeIn } from "@/components/motion/fade-in";
import { RevealText } from "@/components/motion/reveal-text";
import { Eyebrow } from "./eyebrow";

type SectionHeadingProps = {
  eyebrow: string;
  /** Supports `*accent*` words (serif italic, brand color). */
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  /** Hero headings play on mount; section headings wait for scroll. */
  trigger?: "mount" | "inView";
  size?: "xl" | "lg" | "md";
  id?: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

const sizes = {
  xl: "text-display-xl",
  lg: "text-display-lg",
  md: "text-display-md",
} as const;

/** Eyebrow + kinetic headline + supporting copy — the rhythm of every section. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  trigger = "inView",
  size = "lg",
  id,
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn("flex flex-col", centered && "items-center text-center", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <RevealText
        id={id}
        as={as}
        trigger={trigger}
        text={title}
        className={cn(
          "mt-6 max-w-4xl font-semibold text-balance text-fg",
          sizes[size],
          titleClassName,
        )}
      />
      {description ? (
        <FadeIn
          delay={0.15}
          className={cn(
            "mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-fg-2",
            descriptionClassName,
          )}
        >
          {description}
        </FadeIn>
      ) : null}
    </div>
  );
}
