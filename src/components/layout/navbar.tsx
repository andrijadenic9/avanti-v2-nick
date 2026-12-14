"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/cn";
import { springs } from "@/lib/motion";
import { isScrollJumping } from "@/lib/scroll-jump";
import { appLink, primaryCta } from "@/config/site";
import { Logo } from "@/components/icons/logo";
import { MenuToggleIcon } from "@/components/icons/ui/menu-toggle-icon";
import { Magnetic } from "@/components/motion/magnetic";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { GlassToggle } from "@/components/theme/glass-toggle";
import { ButtonLink } from "@/components/ui/button";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

const CONDENSE_AT = 24;
const HIDE_AFTER = 160;
const DIRECTION_THRESHOLD = 6;

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/**
 * Floating glass navbar. Transparent over the top of the page, it condenses
 * into glass once scrolled, tucks away while reading down and springs back on
 * the first scroll up. The bar is the anchored element during route view
 * transitions (`.vt-site-header`).
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const condensed = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > CONDENSE_AT,
    () => false,
  );

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    // Hold still during sub-nav jumps, so the pill bar doesn't slide under the cursor.
    if (isScrollJumping()) return;
    const delta = latest - (scrollY.getPrevious() ?? latest);
    if (latest < HIDE_AFTER) setTucked(false);
    else if (delta > DIRECTION_THRESHOLD) setTucked(true);
    else if (delta < -DIRECTION_THRESHOLD) setTucked(false);
  });

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const isHidden = tucked && !menuOpen;
  const solid = condensed || menuOpen;

  // Lets sticky sub-navigation bars (`.follow-nav`) slide into the freed space.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-nav-tucked", isHidden);
  }, [isHidden]);

  // The fixed <header> is only a transparent shell; it keeps its box even while
  // the bar is tucked away, right where `.follow-nav` slides in. So the shell is
  // click-through and only the bar itself (and the mobile menu) takes pointer input.
  return (
    <header
      onFocusCapture={() => setTucked(false)}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
    >
      <motion.div
        initial={false}
        animate={{ y: isHidden ? "-140%" : "0%" }}
        transition={springs.soft}
        className="pointer-events-auto relative z-10 mx-auto max-w-site"
      >
        {/* `data-nav-bar` + `data-menu-open` let the Home hero re-theme the bar
            light-on-dark while it floats over the dark stage (theme.css). */}
        <div
          data-nav-bar=""
          data-menu-open={menuOpen}
          data-solid={solid}
          className={cn(
            "vt-site-header flex h-14 items-center gap-3 rounded-full border border-transparent pr-2 pl-4 sm:h-16 sm:pr-2.5 sm:pl-5",
            "[backdrop-filter:blur(0px)_saturate(100%)] transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-out-expo",
            "data-[solid=true]:glass",
          )}
        >
          <Logo onNavigate={closeMenu} />

          <nav aria-label="Primary" className="mx-auto hidden lg:block">
            <NavLinks />
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <div className="flex items-center gap-1.5">
              <ThemeToggle />
              <GlassToggle />
            </div>
            {/* Existing users go straight to the web app. */}
            <a
              href={appLink.href}
              className="hidden h-9 items-center rounded-full px-3.5 text-sm font-medium text-fg-2 transition-colors duration-300 hover:text-fg lg:inline-flex"
            >
              {appLink.label}
            </a>
            <Magnetic field={8} className="hidden sm:inline-flex">
              <ButtonLink href={primaryCta.href} size="sm" withArrow onClick={closeMenu}>
                {primaryCta.label}
              </ButtonLink>
            </Magnetic>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-10 place-items-center rounded-full text-fg transition-colors duration-300 hover:bg-glass-subtle lg:hidden"
            >
              <MenuToggleIcon open={menuOpen} className="size-5.5" />
            </button>
          </div>
        </div>
      </motion.div>

      <MobileMenu open={menuOpen} onClose={closeMenu} returnFocusRef={menuButtonRef} />
    </header>
  );
}
