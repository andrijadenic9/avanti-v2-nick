import Link from "next/link";
import type { Route } from "next";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRightIcon } from "@/components/icons/ui/glyphs";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type SharedProps = {
  variant?: Variant;
  size?: Size;
  /** Trailing arrow that slides through on hover. */
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
};

const base =
  "group/button relative isolate inline-flex shrink-0 select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,scale,filter] duration-300 ease-out-expo active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  /* Glass ON: the app's lit gradient (orange / ice blue). Glass OFF: btn-from = btn-to, i.e. flat brand. */
  primary:
    "bg-linear-to-b from-btn-from to-btn-to text-on-brand shadow-brand hover:brightness-106",
  secondary: "glass text-fg hover:border-line-strong",
  ghost: "text-fg-2 hover:bg-glass-subtle hover:text-fg",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-13 px-7 text-base",
};

function ButtonContent({ variant, withArrow, children }: Omit<SharedProps, "size" | "className">) {
  return (
    <>
      {variant === "primary" ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 -translate-x-full bg-linear-to-r from-transparent via-sheen to-transparent transition-transform duration-700 ease-out-expo group-hover/button:translate-x-full"
        />
      ) : null}
      <span className="relative">{children}</span>
      {withArrow ? (
        <ArrowRightIcon
          size="1.05em"
          className="relative -mr-0.5 group-hover/button:animate-arrow-through"
        />
      ) : null}
    </>
  );
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: Pick<SharedProps, "variant" | "size" | "className">) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = SharedProps & Omit<ComponentPropsWithoutRef<"button">, keyof SharedProps>;

export function Button({
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...rest}>
      <ButtonContent variant={variant} withArrow={withArrow}>
        {children}
      </ButtonContent>
    </button>
  );
}

type ButtonAnchorProps = SharedProps & {
  /** Absolute URL outside this site (e.g. the web app). */
  href: string;
} & Omit<ComponentPropsWithoutRef<"a">, keyof SharedProps | "href">;

/** Button-styled plain `<a>` for links that leave the marketing site. */
export function ButtonAnchor({
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  children,
  href,
  ...rest
}: ButtonAnchorProps) {
  return (
    <a href={href} className={buttonClasses({ variant, size, className })} {...rest}>
      <ButtonContent variant={variant} withArrow={withArrow}>
        {children}
      </ButtonContent>
    </a>
  );
}

type ButtonLinkProps = SharedProps & {
  href: Route;
} & Omit<ComponentPropsWithoutRef<typeof Link>, keyof SharedProps | "href">;

export function ButtonLink({
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  children,
  href,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonClasses({ variant, size, className })} {...rest}>
      <ButtonContent variant={variant} withArrow={withArrow}>
        {children}
      </ButtonContent>
    </Link>
  );
}
