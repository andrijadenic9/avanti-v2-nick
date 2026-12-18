"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { appLink, mainNav, primaryCta } from "@/config/site";
import { Logo } from "@/components/icons/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { PillLink } from "@/components/ui/button";
import { MobileMenu } from "./mobile-menu";

/**
 * Slim sticky bar (52px), apple.com style: translucent canvas with a light
 * blur, a hairline below, the mark on the left, 3 links centered, and the
 * theme toggle + quiet "Sign in" + one pill on the right.
 */
export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={cn(
          "relative z-10 border-b transition-colors duration-200",
          menuOpen ? "border-transparent bg-canvas" : "border-line/70 nav-blur",
        )}
      >
        <div className="mx-auto flex h-13 w-full max-w-wide items-center gap-4 px-5 sm:px-8 md:grid md:grid-cols-[1fr_auto_1fr]">
          <Logo onNavigate={closeMenu} className="justify-self-start" />

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {mainNav.map((link) => {
                const current = link.match !== null && pathname === link.match;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "text-sm tracking-[-0.01em] transition-colors duration-200 hover:text-ink",
                        current ? "text-ink" : "text-ink-2",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 justify-self-end sm:gap-3 md:ml-0">
            <ThemeToggle />
            <a
              href={appLink.href}
              className="hidden text-sm tracking-[-0.01em] text-ink-2 transition-colors duration-200 hover:text-ink md:inline"
            >
              {appLink.label}
            </a>
            <PillLink href={primaryCta.href} size="sm" onClick={closeMenu}>
              {primaryCta.label}
            </PillLink>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
              className="-mr-1.5 grid size-8 place-items-center rounded-full text-ink md:hidden"
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        returnFocusRef={menuButtonRef}
        pathname={pathname}
      />
    </header>
  );
}

/** Two lines that turn into an X (CSS transforms only). */
function MenuIcon({ open }: { open: boolean }) {
  const line =
    "absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-[translate,rotate] duration-300 ease-apple";
  return (
    <span aria-hidden="true" className="relative block h-3 w-[18px]">
      <span className={cn(line, "top-[1px]", open && "translate-y-[4.5px] rotate-45")} />
      <span className={cn(line, "bottom-[1px]", open && "-translate-y-[4.5px] -rotate-45")} />
    </span>
  );
}
