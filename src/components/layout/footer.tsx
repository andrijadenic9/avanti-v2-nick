import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { footerColumns, legalLinks, primaryCta, siteConfig } from "@/config/site";
import { Logo } from "@/components/icons/logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { BackToTop } from "./back-to-top";
import { FooterWordmark } from "./footer-wordmark";

function FooterLink({ href, children }: { href: Route; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group/link relative inline-flex text-[0.9375rem] text-fg-2 transition-colors duration-300 hover:text-fg"
    >
      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover/link:origin-left group-hover/link:scale-x-100"
        />
      </span>
    </Link>
  );
}

/** 4-column enterprise footer: brand · Platform · Solutions · Company. */
export function Footer() {
  return (
    <footer id="site-footer" className="relative isolate overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        data-footer-glow=""
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(60%_70%_at_50%_0%,var(--color-mesh-1),transparent_70%)] opacity-50"
      />

      <Container className="grid gap-12 pt-20 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-fg-2">
            <span className="font-medium text-fg">{siteConfig.tagline}</span>{" "}
            {siteConfig.footerBlurb}
          </p>
          <ButtonLink href={primaryCta.href} size="sm" withArrow className="mt-8">
            {primaryCta.label}
          </ButtonLink>
        </div>

        {footerColumns.map((column) => {
          const headingId = `footer-${column.title.toLowerCase()}`;
          return (
            <nav key={column.title} aria-labelledby={headingId}>
              <h2 id={headingId} className="font-mono text-eyebrow text-fg-muted uppercase">
                {column.title}
              </h2>
              <ul className="mt-6 space-y-3.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          );
        })}
      </Container>

      <FooterWordmark />

      <Container className="flex flex-col-reverse gap-4 border-t border-line py-6 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{siteConfig.copyright}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {legalLinks.map((link) => (
            <FooterLink key={link.href} href={link.href}>
              <span className="text-sm">{link.label}</span>
            </FooterLink>
          ))}
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
