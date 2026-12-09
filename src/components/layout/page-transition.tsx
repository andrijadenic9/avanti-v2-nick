import { ViewTransition, type ReactNode } from "react";

/**
 * Wrap each page's content (in page.tsx — layouts persist and never exit).
 * On <Link> navigations React runs a native View Transition: the old page
 * sinks and fades (`.page-exit`), the new one rises through a soft mask
 * (`.page-enter`). Choreography lives in globals.css; the header stays anchored.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
