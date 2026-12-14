<project_context>
Project: Avanti Hub — multipage B2B marketing website (Enterprise Workforce, Organization & Access / SSO Platform).
Primary specification & copy source of truth: `AVANTI_HUB_SPEC.md`.
Read only the sections of `AVANTI_HUB_SPEC.md` needed for the current phase to keep context lean.
</project_context>

<tech_stack>
- Framework: Next.js (App Router) OR Vite + React 19 (choose the best fit for multipage SEO, routing, and fluid page transitions).
- Language: TypeScript (strict mode, zero `any`).
- Styling: Tailwind CSS v4.
- Package Manager: `pnpm`.
- Animations & Smooth Scroll: Agent's choice — select best-in-class libraries for 60fps spring physics, scroll-linked storytelling, layout morphing, interactive drag-and-drop, and smooth scrolling.
- Icons & Visuals: Craft bespoke, custom animated SVG icons and interactive vector graphics wherever they elevate the experience rather than relying only on generic static icon packs.
</tech_stack>

<design_and_motion_rules>
1. Single Color Source of Truth:
   - ALL colors MUST be defined in `src/styles/theme.css` using CSS custom properties for `[data-theme="light"]` and `[data-theme="dark"]`, mapped to Tailwind v4 `@theme` tokens.
   - NEVER hardcode hex, rgb, or rgba color values inside components.
   - Implement a zero-flash Light/Dark mode toggle persisted in `localStorage`.
   - First visit (empty `localStorage`) = flat Dark with Glass OFF, regardless of the OS color-scheme preference (owner decision, Dec 2026). The default lives in `DEFAULT_THEME` / `DEFAULT_GLASS` in `src/lib/theme.ts`.
2. Modular Visual Placeholders (`<MediaSlot />`):
   - Every dashboard preview, org chart, SSO flow, or feature showcase MUST be wrapped in a reusable `<MediaSlot id aspectRatio imageSrc? alt fallbackComponent />`.
   - When `imageSrc` is omitted, render the rich, interactive code-built UI mockup (`fallbackComponent`) and leave a clear comment indicating the future screenshot path (e.g., `/images/slots/<id>.png`).
3. Awwwards-Grade Motion:
   - Prioritize jaw-dropping, cohesive, 60fps animations (GPU-accelerated `transform`/`opacity`), interactive micro-demos, spotlight bento cards, and kinetic typography.
   - Primary `Get Started Free` buttons stay stationary on hover: no magnetic cursor pull, lift or scale (owner decision, Dec 2026). Hover feedback is only the sheen sweep, brightness/glow and the arrow nudge. This supersedes the "magnetic hover" in AVANTI_HUB_SPEC.md §1.4 (Signature Motion Moments, item 6).
   - Always respect `prefers-reduced-motion` and ensure full responsiveness on desktop and mobile.
4. Configurable Pricing:
   - Keep all numeric pricing values centralized in `src/config/pricing.ts` for instant editing.
</design_and_motion_rules>

<brand_guardrails>
- Brand name is strictly **Avanti Hub** (never use legacy "Management Hub").
- Primary CTA across the entire site: `Get Started Free` (routes to `/get-started`). This replaces the legacy `Start Free Trial` / `/start-trial`.
- Navbar + mobile menu: `Sign In` links to the web app via `appLink` in `src/config/site.ts` (staging URL for now; override with `NEXT_PUBLIC_APP_URL`). Contact stays reachable from the Footer and "Talk to Our Team" CTAs.
- Never use the word "trial" in copy. Frame sign-up as creating a free workspace ("Create your free workspace in under 10 minutes").
- `/pricing` is built but currently **hidden**: its code lives in `src/app/_pricing/` (a Next.js private folder, so it is not routed) and is removed from the Navbar, mobile menu, Footer, sitemap and all internal links. Do not link to it or re-enable it unless asked. Re-enable steps are in the header comment of `src/app/_pricing/page.tsx`.
- Strict Factual Scope — ONLY reference verified capabilities: Single Sign-On (SSO), 2FA, OAuth 2.0, OpenID Connect (OIDC), SAML, Google Workspace automatic sync, external web applications, and internal/custom applications.
- NEVER invent unverified third-party logos (e.g., Slack, Jira, Salesforce) or compliance certifications (e.g., SOC 2, ISO 27001, HIPAA, GDPR).
- Owner-approved exception (Dec 2026): the Home apps grid may show ONLY the owner-supplied logos in `public/images/brands/`, framed as example apps that "connect through SSO" (never "partners" or "official integrations"), always with the trademark disclaimer from `src/content/home.ts`.
- Tone for Activity Tracking: Frame strictly as zero-friction automatic visibility ("teams don't need manual timers"), NEVER as employee surveillance.
- Tone for Competitor Comparisons: Position around unification and simplicity; never make unverified absolute claims that competitors technically lack a feature.
</brand_guardrails>

<scope_boundary>
  - STRICTLY a static, frontend-only marketing/promotional website. Do NOT build a real web application, backend, database, authentication, or API routes.
  - All interactive showcases (Drag & Drop Org Chart, SSO flow, Adoption charts, Report Center) are purely visual client-side UI demos powered by hardcoded mock data.
  - Forms (/get-started, /contact) must be frontend-only with client-side validation and an animated mock success state (no backend submission).
  - Must build cleanly as a static site (e.g., Vite SPA or Next.js static export).
</scope_boundary>

<workflow_rules>
- Build strictly in phases — NEVER rush or generate all 7 pages in a single pass.
- Phase 1: Project setup, chosen animation stack, `src/styles/theme.css` (Light + Dark), `<MediaSlot />`, custom SVG brand emblem & animated icon primitives, sticky glassmorphic Navbar (with animated theme toggle), Footer, and routing skeleton.
- Phase 2: Complete Home page (`/`) with all 9 sections and signature interactive animations (Convergence Hero, Interactive Drag & Drop Org Chart, One Employee scroll pipeline, Department switcher).
- Phase 3: Remaining pages (`/platform`, `/solutions`, `/why-avanti-hub`, `/security-integrations`, `/pricing` (currently hidden), `/get-started`, `/contact`) built with the exact same visual craft and animation quality.
- After completing each phase, run TypeScript and production build checks (`pnpm build`) and fix all errors before reporting completion.
</workflow_rules>