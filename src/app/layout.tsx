import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Geist_Mono, Instrument_Serif } from "next/font/google";
import { cn } from "@/lib/cn";
import { DEFAULT_GLASS, DEFAULT_THEME } from "@/lib/theme";
import { siteConfig } from "@/config/site";
import { Providers } from "@/components/providers";
import { ThemeScript } from "@/components/theme/theme-script";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SkipLink } from "@/components/layout/skip-link";
import { AmbientBackdrop } from "@/components/layout/ambient-backdrop";
import "@/styles/globals.css";

/* DM Sans — the product UI's typeface. Variable (wght + optical size). */
const sans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en-US"
      // Server default = first-visit look (also what no-JS visitors get);
      // the inline ThemeScript swaps in any stored choice before first paint.
      data-theme={DEFAULT_THEME}
      data-glass={DEFAULT_GLASS}
      suppressHydrationWarning
      className={cn(sans.variable, mono.variable, serif.variable)}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="font-sans text-fg antialiased">
        <AmbientBackdrop />
        <Providers>
          <SkipLink />
          <Navbar />
          <main id="main" tabIndex={-1} className="relative isolate">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
