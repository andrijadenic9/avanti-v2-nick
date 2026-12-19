<project_context>
Project: Avanti Hub, a multipage B2B marketing website for an SSO and access platform built for US trucking offices (dispatch, safety, accounting).
Design direction (owner decision, Dec 2026): "Simple & Clean", in the spirit of apple.com. Keep it simple.
Current status and how to resume: `BUILD_PROGRESS.md`. Screenshot and video slots: `MEDIA_SLOTS.md`.
`AVANTI_HUB_SPEC.md` is legacy background from the previous design. Where it conflicts with this file, this file wins. Its copy, sections, glass themes and motion moments do not apply any more.
</project_context>

<tech_stack>
- Framework: Next.js 16 (App Router), static export (`output: "export"`), `typedRoutes` on.
- Language: TypeScript (strict mode, zero `any`).
- Styling: Tailwind CSS v4.
- Package manager: `pnpm`.
- Font: Inter only, via `next/font/google` with the `opsz` axis and `font-optical-sizing: auto`. Display headings use tight negative tracking (the `text-hero` / `text-title` / `text-headline` tokens in `src/styles/globals.css`).
- Motion: no animation or smooth-scroll libraries (Lenis and motion were removed on purpose). Use CSS only, via `<Reveal>` in `src/components/ui/reveal.tsx` and the `.fade-up` class. The one exception is the Home hero org map's connector pulse, also pure CSS (`.org-draw`, `.org-beam`, `.live-dot` in `src/styles/globals.css`).
- Icons and visuals: small hand-written SVGs and code-built UI visuals that use theme tokens only. They are static, except the Home hero's org map (`src/components/visuals/org-map-visual.tsx`).
</tech_stack>

<design_and_motion_rules>
1. Colors, single source of truth:
   - ALL colors are CSS custom properties in `src/styles/theme.css`, for `[data-theme="light"]` (also `:root`) and `[data-theme="dark"]`, mapped to Tailwind through `@theme inline`.
   - NEVER hardcode hex, rgb or rgba values in components. `pnpm check:colors` enforces this.
   - Exactly two themes. Light is the default on every first visit, whatever the OS preference. Dark is a toggle.
     - Light: canvas #ffffff, surface #f5f5f7, ink #1d1d1f, ink-2 #6e6e73, accent #0071e3.
     - Dark: canvas #000000, surface #1d1d1f, ink #f5f5f7, ink-2 #a1a1a6, accent #2997ff.
   - The theme switch has zero flash and is stored in `localStorage` under `avanti-hub-theme`. The default lives in `DEFAULT_THEME` in `src/lib/theme.ts`.
   - There is no Glass or Dark Glass: no `data-glass`, ambient backdrops or frosted cards. The navbar's light blur is the only translucent surface.
2. Calm, clean layout and no "AI slop":
   - Plenty of whitespace, centered headings, and alternating canvas and surface bands.
   - Never use eyebrows or uppercase kickers, Space Grotesk, monospace index numbers, serif or italic accents, glowing ticks, badges or gradients.
3. Motion:
   - The only effect is a subtle fade with an 8–12px rise when content enters view. Hover feedback is color or opacity only.
   - One owner-approved exception (Dec 2026): the Home hero org map. Its connectors draw on once, then a short accent pulse travels down each one (1.8s travel, 1.8s rest), and the "online" dot breathes softly. It is CSS only, with no blur or drop-shadow filters and no gradients. Don't add looping motion anywhere else.
   - One owner-approved video exception (Dec 2026): the Home explainer video (`autoplay: true` in `src/config/media-slots.ts`) plays muted, once, when half of it scrolls into view. It pauses when fully out of view, has a small pause / play / replay button, never loops, and never restarts by itself after the visitor pauses it. Under reduced motion it waits for a click.
   - One owner-approved disclosure exception (Dec 2026): the /features FAQ (`src/components/features/faq.tsx`). An opened answer fades in, opacity only, in 0.35s (`.disclosure-body`, `src/styles/globals.css` §4). The plus loses its vertical bar (opacity) to become a minus. There's no height animation or rotation, and reduced motion turns it off.
   - No scroll-jacking, sticky scroll scenes, stacking sheets, parallax, magnetic buttons, auto-advancing carousels or page transitions.
   - Always respect `prefers-reduced-motion`, which turns everything off, and stay fully responsive from 390px to wide desktop.
4. Call to action:
   - One Apple-style pill, `Get Started` (routes to `/get-started`), in the Navbar, the Hero and the closing CTA. Its label lives in `primaryCta` in `src/config/site.ts`.
   - It may be paired with a quiet text link ("Watch the video ›", "Learn more ›"). Never put two competing buttons side by side.
5. Media slots (`<MediaSlot />` and `<VideoSlot />`):
   - Every product image and video goes through a slot registered in `src/config/media-slots.ts`, with its path, ratio, export size and alt text. Document each slot in `MEDIA_SLOTS.md`.
   - Until a file is set, a slot shows a minimal static visual (`src/components/visuals/`) or a calm placeholder.
   - The code-built product visuals (`src/components/visuals/`) live on `/features` only, one per section, and are never reused on Home. Home has the hero org map, the explainer video and the four problem tiles (owner decision, Dec 2026). The tiles follow the apple.com promo layout: centered copy and `Learn more ›` on top, and an edge-to-edge `home-problem-*` image slot at the bottom (`frame="bleed"`, `fit: "contain"` by default, `"cover"` for photos). Each slot shows only an owner-supplied image, or a soft `bg-scrim` tint until one is set.
   - The video frame is a dark "cinema" screen in both themes, with a white round play button. It uses the `--cinema*` tokens in `src/styles/theme.css` §3c, never `bg-panel`.
   - NEVER render slot ids, file paths, pixel sizes or "placeholder" labels on screen, in dev or in production. The owner demos straight from `pnpm dev`.
</design_and_motion_rules>

<brand_guardrails>
- The brand name is strictly **Avanti Hub**. Never use the legacy "Management Hub". The staging app URL in `appLink` is a URL, not copy.
- The primary CTA is `Get Started`. Do NOT mention pricing, plans or "free" anywhere for now. Never use the word "trial".
- `Sign in` is a quiet text link (Navbar on md+, mobile menu, Footer) to the web app, via `appLink` in `src/config/site.ts`. It is a staging URL for now; override it with `NEXT_PUBLIC_APP_URL`.
- Lead with the driver-to-office analogy: the control a fleet has on the road, now in the office.
- Strict factual scope. Only reference these verified capabilities:
  - Single sign-on, with SAML 2.0 and OpenID Connect / OAuth 2.0.
  - SCIM 2.0 provisioning.
  - Security: 2FA, trusted devices, login alerts and a full audit log.
  - Google Workspace with Avanti Hub as the identity provider (Avanti Login redirect), plus user provisioning (import, create, deactivate, delete).
  - One-click access on and off across connected apps.
  - Team management: org map, departments, shifts, time off, on-duty and late.
  - Microsoft 365 / Entra ID is "coming next", never "available".
- Connected apps. Show exactly this list:
  - Trucking and ELD: AI ELD, Synergy, DrivePoser.
  - Office: Google Workspace, Slack, HubSpot, RingCentral, monday.com, DocuSign, Total IFTA.
  - Coming next: Microsoft 365 / Entra ID, Samsara, Asana.
- NEVER mention or include ProLogs.
- Apps are shown as connecting through Avanti Hub's sign-in. They are never "partners" or "official integrations".
  - Keep the trademark line under the app tiles.
  - Logos may only come from the owner-supplied files in `public/images/brands/`. Each app's logo path is wired in `src/config/apps.ts`; until its file exists, `<AppIcon />` shows a monogram.
- NEVER invent compliance certifications (for example SOC 2, ISO 27001, HIPAA, GDPR), customer names, testimonials or statistics.
- Tone for team and activity features: frame them strictly as clarity and automatic visibility ("who is on duty, who is running late"), NEVER as employee surveillance.
- Tone for comparisons: position around unification and simplicity. Never make unverified claims that competitors lack a feature.
</brand_guardrails>

<scope_boundary>
- STRICTLY a static, frontend-only marketing website. Do NOT build a real web application, backend, database, authentication or API routes.
- Routes: `/`, `/features`, `/get-started`, `/privacy`, `/terms` and the 404 page. Legacy pages (platform, solutions, why, security, contact, pricing) were deleted in the redesign. They remain only in git history on `main` and `landing-trucking-redesign`; do not bring them back unless asked.
- Visuals are static, client-side mocks with hardcoded, invented data.
- Forms (`/get-started`) are frontend-only, with client-side validation and a mock success state. There is no backend submission.
- The site must build cleanly as a static export (`pnpm build` → `out/`).
</scope_boundary>

<workflow_rules>
- Plan larger changes first, then work in small, logical commits on the current branch.
- Before reporting any change as complete, run `pnpm check` (typecheck, lint, color guard, static build) and fix all errors.
- Check visual changes in both themes, at 1440×900 and 390×844, with `node scripts/dev/shots.mjs` against the running `pnpm dev` (port 3000). Usage is in the script's header comment.
- Keep `public/images/media/` untouched and unstaged unless the owner asks.
- Update `BUILD_PROGRESS.md` after each finished piece of work.
</workflow_rules>
