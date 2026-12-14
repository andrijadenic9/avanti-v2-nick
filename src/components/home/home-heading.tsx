import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FadeIn } from "@/components/motion/fade-in";
import { RevealText } from "@/components/motion/reveal-text";

type HomeHeadingProps = {
  /** Primary clause, in the primary ink. */
  title: string;
  /** Optional continuation, in the muted ink (same face — no serif accents). */
  muted?: string;
  description?: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "xl" | "lg" | "md";
  align?: "left" | "center";
  /** `split`: headline left, supporting copy right (desktop). */
  layout?: "stack" | "split";
  trigger?: "mount" | "inView";
  id?: string;
  className?: string;
  titleClassName?: string;
  /** Extra content under the description (e.g. a CTA). */
  children?: ReactNode;
};

const sizes = {
  xl: "text-headline-xl",
  lg: "text-headline-lg",
  md: "text-headline-md",
} as const;

/**
 * Home headline system: geometric DM Sans, weight 500, kinetic word rise and
 * a two-tone split (primary → muted) instead of eyebrows or serif accents.
 */
export function HomeHeading({
  title,
  muted,
  description,
  as = "h2",
  size = "lg",
  align = "left",
  layout = "stack",
  trigger = "inView",
  id,
  className,
  titleClassName,
  children,
}: HomeHeadingProps) {
  const centered = align === "center";
  const split = layout === "split";
  // RevealText renders `*…*` spans with `accentClassName` — used here for the muted clause.
  const text = muted ? `${title} *${muted}*` : title;

  return (
    <div
      className={cn(
        "flex flex-col",
        centered && "items-center text-center",
        split && "gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16",
        className,
      )}
    >
      <RevealText
        id={id}
        as={as}
        trigger={trigger}
        text={text}
        stagger={trigger === "mount" ? 55 : 35}
        accentClassName="text-fg-muted"
        className={cn(
          "font-medium text-balance text-fg",
          sizes[size],
          split ? "max-w-3xl" : "max-w-4xl",
          titleClassName,
        )}
      />
      {description || children ? (
        <FadeIn
          delay={0.12}
          className={cn(
            "flex flex-col gap-7",
            !split && "mt-7",
            centered && "items-center",
            split && "lg:max-w-sm lg:pb-1.5",
          )}
        >
          {description ? (
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-pretty text-fg-2 md:text-lg">
              {description}
            </p>
          ) : null}
          {children}
        </FadeIn>
      ) : null}
    </div>
  );
}
