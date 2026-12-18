"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { cn } from "@/lib/cn";
import { appLink, mainNav } from "@/config/site";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  pathname: string;
};

/**
 * Full-width panel under the bar (below md): large links and Sign in (the
 * one pill stays in the bar). Fades in with an 8px drop; Esc closes it; focus moves into the
 * panel on open and back to the menu button on close; page scroll is locked.
 */
export function MobileMenu({ open, onClose, returnFocusRef, pathname }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    if (open) {
      wasOpen.current = true;
      root.classList.add("scroll-lock");
      panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });

      const onKey = (event: KeyboardEvent) => {
        if (event.key === "Escape") onClose();
      };
      const onResize = () => {
        if (window.matchMedia("(min-width: 48rem)").matches) onClose();
      };
      window.addEventListener("keydown", onKey);
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("resize", onResize);
      };
    }

    root.classList.remove("scroll-lock");
    if (wasOpen.current) {
      wasOpen.current = false;
      returnFocusRef.current?.focus({ preventScroll: true });
    }
    return undefined;
  }, [open, onClose, returnFocusRef]);

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      inert={!open}
      aria-hidden={!open}
      data-open={open}
      className={cn(
        "fixed inset-x-0 top-13 bottom-0 overflow-y-auto bg-canvas md:hidden",
        // `visibility` only transitions on close: on open it must flip at once,
        // or the first link isn't focusable yet when focus moves into the panel.
        "transition-[opacity,translate] duration-300 ease-apple data-[open=false]:transition-[opacity,translate,visibility]",
        "data-[open=false]:invisible data-[open=false]:-translate-y-2 data-[open=false]:opacity-0",
      )}
    >
      <nav aria-label="Mobile" className="px-8 pt-6 pb-12">
        <ul className="flex flex-col gap-1">
          {mainNav.map((link) => {
            const current = link.match !== null && pathname === link.match;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  aria-current={current ? "page" : undefined}
                  className="block py-2 text-[1.75rem] leading-tight font-semibold tracking-[-0.025em] text-ink"
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li>
            <a
              href={appLink.href}
              className="block py-2 text-[1.75rem] leading-tight font-semibold tracking-[-0.025em] text-ink-2"
            >
              {appLink.label}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
