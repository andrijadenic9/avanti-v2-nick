import type { MetadataRoute } from "next";
import { publicPages, siteConfig } from "@/config/site";

// Static export: generated once at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return publicPages.map((page) => ({
    url: new URL(page.href, siteConfig.url).toString(),
    lastModified,
    changeFrequency: "monthly",
    priority: page.priority,
  }));
}
