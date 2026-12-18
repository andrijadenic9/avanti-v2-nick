import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ConnectedApps } from "@/components/home/connected-apps";
import { ExplainerVideo } from "@/components/home/explainer-video";
import { Hero } from "@/components/home/hero";
import { Problems } from "@/components/home/problems";
import { ClosingCta } from "@/components/sections/closing-cta";

const title = `${siteConfig.name} — ${siteConfig.tagline}`;
const description =
  "Avanti Hub is one place to manage the people in your trucking office: one sign-in for every app, access off in one click, a clear view of who can open what, and your office team at a glance.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  // Page-level openGraph/twitter replace the layout's objects, so repeat the shared fields.
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title,
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

/*
 * Home: five calm sections. Surfaces alternate canvas → surface → canvas →
 * surface → canvas, then the surface Footer.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ExplainerVideo />
      <Problems />
      <ConnectedApps />
      <ClosingCta link={{ label: "Explore features", href: "/features" }} />
    </>
  );
}
