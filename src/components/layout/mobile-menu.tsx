"use client";

import { useEffect, useRef, type RefObject } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/cn";
import { maskReveal, springs, staggerChildren } from "@/lib/motion";
import { appLink, mainNav, primaryCta } from "@/config/site";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button";
import { useActiveNavHref } from "./nav-links";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  /** Focus returns here when the menu closes. */
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

/**
 * Full-height glass sheet for < lg viewports. While open: page scroll is
 * locked (Lenis paused), the rest of the page is `inert` (focus stays in the
 * header + sheet), Escape closes, and growing to desktop width closes it.
 */
export function MobileMenu({ open, onClose, returnFocusRef }: MobileMenuProps) {
  const lenis = useLenis();
  const active = useActiveNavHref();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const inertTargets = [
      document.getElementById("main"),
      document.getElementById("site-footer"),
    ].filter((node): node is HTMLElement => node !== null);
    const desktop = window.matchMedia("(min-width: 64rem)");
    const returnTarget = returnFocusRef.current;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };

    lenis?.stop();
    root.classList.add("scroll-lock");
    for (const node of inertTargets) node.inert = true;
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    const frame = requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true });
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis?.start();
      root.classList.remove("scroll-lock");
      for (const node of inertTargets) node.inert = false;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
      returnTarget?.focus({ preventScroll: true });
    };
  }, [open, lenis, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-menu"
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.12 } }}
          transition={{ duration: 0.3 }}
          className="pointer-events-auto fixed inset-0 flex flex-col bg-scrim backdrop-blur-xl lg:hidden"
        >
          <motion.div
            initial={{ y: -18, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -14, opacity: 0, scale: 0.98 }}
            transition={springs.soft}
            className="glass mx-3 mt-19 mb-3 flex flex-1 flex-col overflow-y-auto rounded-3xl p-6 sm:mx-5 sm:mt-22 sm:p-8"
          >
            <nav aria-label="Mobile">
              <motion.ul
                variants={staggerChildren(0.055, 0.1)}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="flex flex-col"
              >
                {mainNav.map((item, index) => {
                  const isActive = item.href === active;
                  return (
                    <li key={item.href} className="border-b border-line">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className="group flex items-center justify-between gap-4 py-4"
                      >
                        <span className="reveal-mask">
                          <motion.span
                            variants={maskReveal}
                            className={cn(
                              "block text-display-md font-semibold transition-colors duration-300",
                              isActive ? "text-brand" : "text-fg group-hover:text-brand",
                            )}
                          >
                            {item.label}
                          </motion.span>
                        </span>
                        <span className="font-mono text-eyebrow text-fg-muted">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </motion.ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.35, ...springs.soft } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="mt-auto grid gap-3 pt-10 sm:grid-cols-2"
            >
              <ButtonAnchor href={appLink.href} variant="secondary" size="lg">
                {appLink.label}
              </ButtonAnchor>
              <ButtonLink href={primaryCta.href} size="lg" withArrow onClick={onClose}>
                {primaryCta.label}
              </ButtonLink>
            </motion.div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
