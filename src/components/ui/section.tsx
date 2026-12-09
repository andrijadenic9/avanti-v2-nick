import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Vertical rhythm for page sections. Give it an `id` to make it an anchor target. */
export function Section({ className, ...rest }: ComponentPropsWithoutRef<"section">) {
  return <section className={cn("relative py-24 md:py-32", className)} {...rest} />;
}
