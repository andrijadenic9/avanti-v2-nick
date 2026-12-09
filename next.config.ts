import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

/**
 * Avanti Hub is a static, frontend-only marketing site (see CLAUDE.md
 * <scope_boundary>): `pnpm build` emits plain HTML/CSS/JS into `out/`,
 * deployable to any static host. No server, API routes or backend.
 */
export default function nextConfig(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    output: "export",
    // The image optimizer needs a server; screenshots are served as-is.
    images: { unoptimized: true },
    // `page.dev.tsx` routes (the /playground gallery) exist only in `next dev`.
    pageExtensions: isDev ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],
    reactStrictMode: true,
    typedRoutes: true,
  };
}
