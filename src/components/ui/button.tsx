import Link from "next/link";
import type { Route } from "next";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

/* ==========================================================================
   The site's two actions:
     • PillLink / PillButton: the one primary pill (`Get Started`).
       Hover = a slightly brighter fill. No arrow, sheen, lift or scale.
     • TextLink: a quiet text link with a trailing "›" (`Learn more ›`).
   ========================================================================== */

type PillSize = "sm" | "lg";

const pillBase =
  "inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-full bg-button font-medium text-on-accent transition-colors duration-200 hover:bg-button-hover disabled:pointer-events-none disabled:opacity-60 aria-disabled:pointer-events-none";

const pillSizes: Record<PillSize, string> = {
  sm: "h-8 px-3.5 text-sm tracking-[-0.01em]",
  lg: "h-11 px-6 text-[1.0625rem] tracking-[-0.015em]",
};

export function pillClasses({ size = "lg", className }: { size?: PillSize; className?: string }) {
  return cn(pillBase, pillSizes[size], className);
}

type PillLinkProps = {
  href: Route;
  size?: PillSize;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;

export function PillLink({ href, size = "lg", className, children, ...rest }: PillLinkProps) {
  return (
    <Link href={href} className={pillClasses({ size, className })} {...rest}>
      {children}
    </Link>
  );
}

type PillButtonProps = {
  size?: PillSize;
} & ComponentPropsWithoutRef<"button">;

export function PillButton({ size = "lg", className, type = "button", ...rest }: PillButtonProps) {
  return <button type={type} className={pillClasses({ size, className })} {...rest} />;
}

/* --------------------------------------------------------------------------
   Text link with a chevron
   -------------------------------------------------------------------------- */

const textLinkClass =
  "group/link inline-flex items-baseline gap-1 text-link underline-offset-4 decoration-1 hover:underline";

function Chevron() {
  return (
    <span aria-hidden="true" className="inline-block translate-y-[0.02em]">
      ›
    </span>
  );
}

type TextLinkProps = {
  /** Internal route, in-page anchor (`#video`) or absolute URL. */
  href: Route | `#${string}` | `https://${string}`;
  className?: string;
  children: ReactNode;
  /** Show the trailing "›" (default true). */
  chevron?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;

export function TextLink({ href, className, children, chevron = true, ...rest }: TextLinkProps) {
  const content = (
    <>
      <span>{children}</span>
      {chevron ? <Chevron /> : null}
    </>
  );

  if (href.startsWith("#") || href.startsWith("https://")) {
    return (
      <a href={href} className={cn(textLinkClass, className)} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href as Route} className={cn(textLinkClass, className)} {...rest}>
      {content}
    </Link>
  );
}
