import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type ContainerProps<T extends ElementType> = {
  as?: T;
  /** `wide` (1200px, default) for grids · `narrow` (980px) for centered copy · `prose` (720px). */
  width?: "wide" | "narrow" | "prose";
} & Omit<ComponentPropsWithoutRef<T>, "as">;

const widths = {
  wide: "max-w-wide",
  narrow: "max-w-narrow",
  prose: "max-w-prose",
} as const;

/** Site-wide horizontal rhythm: max width + responsive gutters. */
export function Container<T extends ElementType = "div">({
  as,
  width = "wide",
  className,
  ...rest
}: ContainerProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component className={cn("mx-auto w-full px-5 sm:px-8", widths[width], className)} {...rest} />
  );
}
