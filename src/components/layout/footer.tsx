import Link from "next/link";
import { appLink, footerLinks, legalLinks, siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

const linkClass = "text-ink-2 transition-colors duration-200 hover:text-ink";

/** Quiet apple.com-style footer: one link row, a hairline, the copyright. */
export function Footer() {
  return (
    <footer className="bg-surface text-[0.8125rem] leading-normal">
      <Container className="py-8">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={appLink.href} className={linkClass}>
                {appLink.label}
              </a>
            </li>
          </ul>
        </nav>

        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink-2">{siteConfig.copyright}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
