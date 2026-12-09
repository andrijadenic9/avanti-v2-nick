# AVANTI HUB — Multipage Website Specification

This document is the complete technical, design, animation, and copywriting blueprint for building the **Avanti Hub** multipage marketing website.

---

# PART 1: Technical, Design System & Animation Blueprint

## 1.1 Project Overview & Brand Guardrails

* **Brand Name:** Avanti Hub (replaces all legacy mentions of "Management Hub").
* **Category:** Enterprise Workforce, Organization & Access (SSO) Platform.
* **Master Positioning:** *One Platform. Total Control.* — Do NOT frame Avanti Hub as just another narrow IAM/SSO tool, HRIS, or time tracker. Frame it as the connected operational center that unifies **People, Access (SSO/2FA), Applications & Adoption, Workforce (Shifts/Leave), Automatic Activity, and Centralized Reporting** around the real organizational structure.
* **Primary CTA:** `Get Started Free` (every page must drive toward this action; secondary CTAs may link to `Explore Platform`, `Talk to Our Team`, or `Contact Sales`).
* **Strict Factual Scope:** Only mention integrations and protocols explicitly verified: **Single Sign-On (SSO), 2FA, OAuth 2.0, OpenID Connect (OIDC), SAML, Google Workspace automatic sync, external web applications, and internal/custom applications**. Do NOT invent third-party logos (e.g., Slack, Jira) or unverified compliance badges (e.g., SOC 2, ISO 27001).
* **Mandatory Tone Rules:**
  * **Activity Tracking:** Never frame as "employee surveillance" or "monitoring workers." Frame as **zero-friction automatic visibility** (*"Your teams don't need to track themselves. Work happens → activity is captured → reports happen automatically."*).
  * **Competitive Comparisons:** Treat comparisons with Okta, Microsoft Entra, JumpCloud, HR platforms, and time trackers as **positioning around simplicity and unification**, never making unverified claims that competitors technically lack a specific feature.

---

## 1.2 Tech Stack & Creative Freedom (Animations & Icons)

* **Framework:** Next.js (App Router) or Vite + React 19 + TypeScript + Tailwind CSS v4.
* **Animation Libraries (Agent's Choice):** You have full creative freedom to choose and combine the best animation and smooth-scrolling libraries for this project to achieve Awwwards-level, 60fps, jaw-dropping motion design (spring physics, scroll-linked storytelling, magnetic interactions, layout morphing, interactive drag-and-drop, and fluid page transitions).
* **Icons & Micro-Illustrations (Custom & Animated):** You are encouraged to design and craft **custom, bespoke SVG icons**—including animated SVG icons and interactive vector graphics (such as glowing SSO token beams, living org-chart connectors, and animated status indicators)—rather than relying solely on generic static icon packs.
* **Performance & Accessibility:** Always respect `prefers-reduced-motion`, GPU-accelerate transforms (`transform`, `opacity`), and keep all interactive mockups silky-smooth on both desktop and mobile.

---

## 1.3 Centralized Color & Theme System (Light + Dark Mode)

All colors MUST live in a single source-of-truth file (`src/styles/theme.css`) using CSS custom properties mapped to Tailwind CSS v4 `@theme` tokens. Changing the brand palette in the future must require editing only this one file.

Provide a smooth, animated Light/Dark theme toggle in the navbar (persisted in `localStorage` with zero flash on load).

```css
/* src/styles/theme.css — SINGLE SOURCE OF TRUTH FOR ALL COLORS */

:root,
[data-theme="light"] {
  /* Brand & Accents (Warm Editorial Light Mode) */
  --brand-primary: #EF6327;
  --brand-primary-hover: #D9531A;
  --brand-secondary: #F5C2AC;
  --brand-tint: rgba(239, 99, 39, 0.15);
  --brand-glow: rgba(239, 99, 39, 0.25);

  /* Backgrounds & Glass Surfaces */
  --bg-page: #FAF9F7;
  --bg-elevated: #FFFFFF;
  --bg-glass: rgba(255, 255, 255, 0.78);
  --bg-glass-subtle: rgba(245, 194, 172, 0.14);

  /* Typography */
  --text-primary: #14151A;
  --text-secondary: #4B4E59;
  --text-muted: #767A87;
  --text-on-brand: #FFFFFF;

  /* Borders & Dividers */
  --border-subtle: rgba(20, 21, 26, 0.08);
  --border-strong: rgba(20, 21, 26, 0.16);
  --border-accent: rgba(239, 99, 39, 0.35);

  /* Semantic Status (Org Chart & Alerts) */
  --status-online: #16A34A;
  --status-idle: #D97706;
  --status-offline: #6B7280;
  --status-absent: #DC2626;
}

[data-theme="dark"] {
  /* Brand & Accents (Sleek Obsidian + Electric Blue Dark Mode) */
  --brand-primary: #6F9BF5;
  --brand-primary-hover: #8BB0FF;
  --brand-secondary: #A6C3FF;
  --brand-tint: rgba(111, 155, 245, 0.16);
  --brand-glow: rgba(111, 155, 245, 0.32);

  /* Backgrounds & Glass Surfaces */
  --bg-page: #0D0E12;
  --bg-elevated: #14151B;
  --bg-glass: rgba(28, 29, 34, 0.88);
  --bg-glass-subtle: rgba(24, 25, 30, 0.66);

  /* Typography */
  --text-primary: #F5F7FA;
  --text-secondary: #A3A8B8;
  --text-muted: #6E7485;
  --text-on-brand: #0D0E12;

  /* Borders & Dividers */
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.16);
  --border-accent: rgba(111, 155, 245, 0.40);

  /* Semantic Status (Org Chart & Alerts) */
  --status-online: #34D399;
  --status-idle: #FBBF24;
  --status-offline: #9CA3AF;
  --status-absent: #F87171;
}
```

---

## 1.4 Flexible Visual System (`<MediaSlot/>`) & Signature Motion Moments

Every visual showcase across the site MUST be wrapped in a reusable `<MediaSlot>` component so the site owner can either keep the code-built interactive UI previews or drop in real screenshots later:

* **Props:** `id: string`, `aspectRatio: string`, `imageSrc?: string`, `alt: string`, `fallbackComponent: ReactNode`.
* **Behavior:** If `imageSrc` is provided, render the real product screenshot with glassmorphic framing and subtle parallax/reveal. If `imageSrc` is omitted (default), render the rich, interactive code-built UI preview (`fallbackComponent`) AND include a clean developer comment noting the recommended replacement path (e.g., `/images/slots/hero-dashboard.png`).

### 6 Signature "Jaw-Dropping" Motion Moments to Craft
1. **The Convergence Hero (Home):** Ambient mesh glow + interactive product centerpiece where floating indicators representing fragmented tools (*HR Record*, *SSO Login*, *Shift Schedule*, *Leave Request*, *App License*, *Activity Log*) orbit briefly and magnetically snap into one luminous, unified Avanti Hub dashboard preview.
2. **Live Interactive Drag & Drop Org Chart (Home & Platform):** An interactive mini Org Chart where visitors can actually drag an employee card from **Sales** to **IT Operations** — watching the team leader card update, the connecting tree bezier line re-route smoothly, and the employee's assigned SSO application badges dynamically change in real time.
3. **The "One Employee" Pinned Scroll Pipeline (Home):** A pinned/sticky scroll sequence where a single employee profile card stays anchored while scrolling illuminates a live vertical or radial circuit connecting: *Profile → Department → Team → Manager → Role → SSO Apps → Shift → Leave → Activity → Performance → Reports*.
4. **Animated SSO & Protocol Beam Diagram (Platform & Security):** Glowing animated SVG light pulses traveling from *Google Workspace Sync* and *User Login (SSO + 2FA)* through the *Avanti Hub Core (OAuth 2.0 / OIDC / SAML)* out to *External SaaS Apps* and *Internal Custom Apps*.
5. **5 Fragmented Systems → 1 Platform Collapse (Why Avanti Hub):** On scroll, 5 overlapping, noisy cards (HR, IAM, Time Tracker, Spreadsheets, Reporting BI) smoothly compress and fuse into one serene, glassmorphic Avanti Hub interface.
6. **Magnetic Buttons, Spotlight Bento Cards & Kinetic Typography:** Subtle cursor-following radial border glow on glassmorphic Bento cards, spring-based magnetic hover on primary `Get Started Free` buttons, and smooth masked line-by-line headline reveals.

---

## 1.5 Global Navigation & Footer

### Navbar (Sticky Glassmorphic Header)
* **Logo:** `Avanti Hub` (custom minimal geometric SVG emblem + crisp wordmark)
* **Links:** `Platform` (`/platform`) | `Solutions` (`/solutions`) | `Why Avanti Hub` (`/why-avanti-hub`) | `Security` (`/security-integrations`) | `Pricing` (`/pricing`)
* **Right Controls:** Animated Light/Dark Theme Switcher | `Contact` (`/contact`) | Primary Button: **`Get Started Free`** (`/get-started`)

### Footer (4-Column Clean Enterprise Layout)
* **Brand Column:** Avanti Hub logo + *"One Platform. Total Control. Unifying people, teams, SSO access, workforce operations, and automatic intelligence."*
* **Platform:** Org Chart & Teams, SSO & Access Control, App Management & Adoption, Workforce & Shifts, Activity & Report Center
* **Solutions:** For HR, For Operations, For IT & Administration, For Executives, Industries
* **Company:** Why Avanti Hub, Security & Integrations, Pricing, Get Started Free, Contact Us
* **Bottom Bar:** `© 2026 Avanti Hub. All rights reserved.` | Privacy Policy | Terms of Service

---

# PART 2: Complete Multipage Website Copy & Section Breakdown

---

## PAGE 1: HOME (`/`)

### Section 1: Hero (Above the Fold)
* **Badge:** `Enterprise Workforce & Access Platform`
* **Headline (H1):** `One Platform. Total Control.`
* **Subheadline:** `Avanti Hub gives growing organizations one secure operational center to manage every employee, every team, every application, and every login—without the complexity of disconnected software.`
* **Primary CTA:** `Get Started Free`
* **Secondary CTA:** `Explore the Platform`
* **Micro-trust Strip (3 pills beneath CTA):** `Setup in under 10 minutes` · `Google Workspace auto-sync` · `OAuth 2.0, OIDC & SAML ready`
* **Visual (`<MediaSlot id="home-hero-dashboard"/>`):** *Signature Animation #1 (The Convergence Hero)* — Unified Avanti Hub dashboard mockup displaying live Org status, SSO app launcher, shift status, and real-time activity pulse.

### Section 2: The Breaking Point (Problem Storytelling)
* **Eyebrow:** `THE PROBLEM`
* **Headline (H2):** `Every growing business reaches the same breaking point.`
* **Kinetic Ticker / Cascading List Animation:**
  * `More employees.` `More departments.` `More locations.` `More applications.` `More managers.` `More spreadsheets.` `More emails.` `More passwords.` `More approvals.` `More confusion.`
* **Lead Paragraph:** `As businesses grow, complexity grows even faster. Everyone ends up working from a different picture:`
* **5 Fragmented Reality Cards (Staggered Entrance):**
  * **HR** manages employees in one system.
  * **Operations** coordinates teams and shifts in another.
  * **Managers** rely on scattered spreadsheets and email threads.
  * **IT** controls application access somewhere else entirely.
  * **Executives** have no complete picture of what is happening across the organization.
* **Closing Impact Line:** `The result every single day: lost productivity, slow onboarding, missed approvals, administrative overload, disconnected teams, and unnecessary security risks.`

### Section 3: Complexity Is Expensive (Value Shift)
* **Eyebrow:** `THE COST OF FRAGMENTATION`
* **Headline (H2):** `Companies don't need more software. They need fewer systems.`
* **4 High-Impact Statement Strip Cards:**
  1. **Every unnecessary click costs time.**
  2. **Every manual process costs money.**
  3. **Every forgotten account creates risk.**
  4. **Every disconnected system creates confusion.**
* **Supporting Copy:** `The same employee appears in five different tools. The same information is entered over and over. Avanti Hub replaces fragmented administration with one connected environment where every department works from a single source of truth.`

### Section 4: The 6 Connected Pillars (Interactive Spotlight Bento Grid)
* **Eyebrow:** `THE AVANTI HUB MODEL`
* **Headline (H2):** `Everything connected around your real organization.`
* **Subheadline:** `Most platforms solve a single isolated problem. Avanti Hub connects all six operational layers into one intuitive experience.`
* **6 Bento Cards (with cursor spotlight + custom animated icons + mini UI previews inside `<MediaSlot/>`):**
  1. **People & Living Org Chart:** `Interactive company hierarchy with live availability (online, offline, idle, absent), department views, and drag-and-drop team restructuring.`
  2. **Access, SSO & 2FA:** `One secure login for all connected tools. Granular role-based permissions powered by OAuth 2.0, OpenID Connect, SAML, and two-factor authentication.`
  3. **Applications & Adoption:** `Manage external and internal custom apps from one place—and see not just who has access, but who actually uses each tool.`
  4. **Workforce, Shifts & Leave:** `Track current shifts and remaining work time alongside public holidays and streamlined leave request-approval workflows.`
  5. **Automatic Activity & Audit Trail:** `Zero manual timers. Work happens, activity is captured automatically, and timestamped logs give IT and HR a complete audit history.`
  6. **Central Report Center:** `Weekly performance scores, application reach, and real-time operational analytics unified in one executive dashboard.`

### Section 5: Interactive Showcase — The "One Employee" Model
* **Eyebrow:** `ONE EMPLOYEE. ONE RECORD.`
* **Headline (H2):** `Why use five systems to manage one employee?`
* **Subheadline:** `From the day they join until the day they leave, every change follows the employee automatically. No duplicated work. No forgotten updates.`
* **Visual (`<MediaSlot id="home-one-employee-pipeline"/>`):** *Signature Animation #3 (Pinned Scroll Pipeline)* showing one profile connecting seamlessly to:
  `Employee Profile → Department → Team & Subteam → Direct Manager → Role & Permissions → SSO Applications → Current Shift → Leave Requests → Automatic Activity → Weekly Performance → Executive Reports.`
* **Plus Interactive Mini-Demo (`<MediaSlot id="home-drag-drop-org"/>`):** *Signature Animation #2* — Interactive prompt: *"Try it: Drag an employee card to a new department to see hierarchy and app access stay aligned."*

### Section 6: One Platform. Every Department. (Animated Tabbed Switcher)
* **Eyebrow:** `BUILT FOR ALIGNMENT`
* **Headline (H2):** `Not another business application. The operational center of your company.`
* **4 Interactive Tabs (with smooth sliding indicator):**
  * **Human Resources:** *Turn HR records into operational clarity.* Manage employee profiles, Google Workspace sync, departments, reporting lines, public holidays, leave approvals, and the full employee lifecycle in one place.
  * **Operations:** *Coordinate moving teams in real time.* Monitor workforce availability, organize teams and subteams, track active shifts and remaining work time, and eliminate spreadsheet bottlenecks.
  * **IT & Administration:** *Enterprise access without enterprise complexity.* Enable Single Sign-On and 2FA, enforce granular role-based access, connect external and custom internal apps (OAuth 2.0, OIDC, SAML), and receive real-time security alerts.
  * **Management:** *Visibility creates better decisions.* Instantly see who is working, who is absent, who holds sensitive access, how teams use company software, and what requires approval today.

### Section 7: Built for Organizations That Keep Moving (Industries Marquee / Grid)
* **Eyebrow:** `INDUSTRIES`
* **Headline (H2):** `Designed for businesses where coordination and visibility are mission-critical.`
* **Interactive Pill/Card Grid (13 documented sectors):**
  * Enterprise Companies · Multi-Site Organizations · Logistics & Transportation · Fleet Management · Warehousing & Distribution · Manufacturing · Construction · Healthcare · Retail · Financial Services · Government · Education · Hospitality
* **Sub-copy:** `If your organization manages people, teams, shifts, and applications across multiple departments or locations, Avanti Hub simplifies the entire operation.`

### Section 8: Business Impact (Outcomes Strip)
* **Eyebrow:** `BUSINESS IMPACT`
* **Headline (H2):** `Every hour saved on administration is an hour invested back into growth.`
* **8 Clean Outcome Tiles (2x4 grid):**
  * Faster employee onboarding (`<10 min` initial workspace setup)
  * Reduced administrative workload
  * Better cross-department collaboration
  * Improved compliance readiness & audit visibility
  * Greater visibility across daily operations
  * More consistent security policies (SSO + 2FA)
  * Higher team productivity without manual time-tracking
  * Faster, data-backed management decisions

### Section 9: Final CTA Banner
* **Headline (H2):** `Growth shouldn't create chaos. It should create opportunity.`
* **Subheadline:** `Launch your organization in under 10 minutes. Connect your workspace, structure your teams, and unify access from day one.`
* **Primary CTA:** `Get Started Free`
* **Secondary CTA:** `Talk to Our Team` (`/contact`)

---

## PAGE 2: PLATFORM (`/platform`)

### Section 1: Platform Hero
* **Eyebrow:** `THE AVANTI HUB PLATFORM`
* **Headline (H1):** `One connected workspace for people, access, and operations.`
* **Subheadline:** `Designed so administration never requires advanced technical expertise—giving growing teams enterprise control without enterprise overhead.`
* **CTA:** `Get Started Free`
* **Visual:** Sticky mini sub-navigation pills allowing smooth jump-scroll to all 6 modules below.

### Section 2: Module 1 — Living Organization & Drag-and-Drop Structure
* **Headline (H2):** `Your organizational structure becomes your management structure.`
* **Copy:** `Stop treating your org chart as a static diagram. In Avanti Hub, your hierarchy actively powers permissions, team ownership, and reporting.`
* **Key Capabilities:**
  * **Interactive Org Chart:** Visual reporting lines with real-time employee status (`online`, `offline`, `idle`, `absent`).
  * **Departments View:** Clean department cards (e.g., Sales, IT, Operations) highlighting each team leader at the top with full team visibility.
  * **Drag & Drop Reorganization:** Move employees between managers or departments directly on the chart—zero manual database editing.
  * **Tree-Structured Teams & Multi-Team Hierarchy:** Model real-world departments, teams, and subteams across multiple organizational levels.
  * **Centralized User Management:** Streamlined onboarding, profiles (name, email, timezone, photo, company domain, direct manager), and automatic user import via Google Workspace.
* **Visual (`<MediaSlot id="platform-org-chart"/>`):** Full interactive Drag & Drop Org Chart + Department Card toggle preview.

### Section 3: Module 2 — Single Sign-On (SSO), 2FA & Role-Based Access
* **Headline (H2):** `Security that protects every login without slowing anyone down.`
* **Copy:** `Give employees one seamless gateway to every tool they need—and give administrators instant, centralized control over every permission.`
* **Key Capabilities:**
  * **Single Sign-On (SSO):** Sign in once to access all authorized external and internal applications without repeated logins.
  * **Two-Factor Authentication (2FA):** Enforce an additional layer of account protection across every login flow.
  * **Granular Role & Access Management (RBAC):** Assign application access precisely by organizational role, department, team, or individual responsibility.
  * **Open Standards Built In:** Full support for **OAuth 2.0**, **OpenID Connect (OIDC)**, and **SAML** for third-party, internal, and custom web applications.
  * **Google Workspace Sync:** Automatically synchronize users and groups to eliminate duplicate data entry.
* **Visual (`<MediaSlot id="platform-sso-flow"/>`):** *Signature Animation #4* — Animated SSO authentication & token beam flow.

### Section 4: Module 3 — Application Management & Adoption Intelligence
* **Headline (H2):** `Don't just manage application access. Understand application adoption.`
* **Copy:** `Most companies know which software licenses they pay for—few know which tools teams actually use. Avanti Hub connects access control directly to real usage intelligence.`
* **Key Capabilities:**
  * **Centralized Application Management:** Connect external SaaS tools and internal/custom company applications, mapped directly to roles and teams.
  * **Application Adoption & Reach Reports:** See real usage analytics per application, employee, and department.
  * **Smarter Software Decisions:** Identify heavily adopted tools, underused software, team adoption gaps, training needs, and software rationalization opportunities.
* **Visual (`<MediaSlot id="platform-app-adoption"/>`):** Interactive bar/heatmap mockup comparing *Assigned Seats vs. Active Adoption* across teams.

### Section 5: Module 4 — Workforce Operations: Shifts, Leave & Availability
* **Headline (H2):** `Where HR records become daily operational clarity.`
* **Copy:** `Eliminate email chains for vacation approvals and disconnected spreadsheets for shift coordination.`
* **Key Capabilities:**
  * **Leave & Request Management:** Built-in visibility into public holidays, simple employee leave submission, and structured request-approval workflows with clear status tracking (`Approved` / `Pending`).
  * **Real-Time Shift Tracking:** Instant visibility into every employee's active shift and remaining working time.
  * **Time + Context:** View working time alongside team, manager, shift, applications, and activity—answering *"How is this team actually operating?"* rather than just *"How many hours were logged?"*
* **Visual (`<MediaSlot id="platform-workforce-shifts"/>`):** Live shift progress bars + 1-click Leave Approval workflow card.

### Section 6: Module 5 — Automatic Activity & Audit History
* **Headline (H2):** `Your teams work. Avanti Hub captures the activity. Reports happen automatically.`
* **Copy:** `Traditional time trackers add administrative busywork: start timer, stop timer, edit timesheet, submit, review. Avanti Hub turns visibility into a silent background process.`
* **Key Capabilities:**
  * **Real-Time Activity Monitoring:** Capture relevant operational and access events automatically without interrupting daily work.
  * **Timestamped Activity Log & History:** Complete, searchable audit trail of logins, permission changes, and key actions for IT, HR, and leadership.
  * **Security Monitoring & Real-Time Alerts:** Instant notifications for login attempts, user role modifications, and potentially suspicious account activity.
* **Visual (`<MediaSlot id="platform-activity-audit"/>`):** Live animated event feed showing clean timestamped entries and a highlighted security alert toast.

### Section 7: Module 6 — Centralized Report Center & Performance
* **Headline (H2):** `You cannot improve what you cannot see.`
* **Copy:** `Stop chasing reports across HR, IT, and department leads. Every operational metric converges inside one centralized Report Center.`
* **Key Capabilities:**
  * **Weekly Performance Reports:** Structured weekly performance scores per employee grounded in activity and relevant operational indicators.
  * **Unified Report Center:** Combined view of team performance, user activity, application reach, and organizational trends in one dashboard.
* **Visual (`<MediaSlot id="platform-report-center"/>`):** Clean executive analytics dashboard mockup with animated number counters.

### Section 8: Under-10-Minute Onboarding Timeline
* **Eyebrow:** `FAST DEPLOYMENT`
* **Headline (H2):** `From zero to fully operational in under 10 minutes.`
* **4-Step Horizontal Animated Stepper:**
  1. **Create Your Organization** — Set up your company domain and unified admin dashboard.
  2. **Sync Your People** — Import users and groups automatically from Google Workspace or add them directly.
  3. **Map Your Structure** — Organize departments, teams, subteams, and managers via drag-and-drop.
  4. **Connect Apps & Go Live** — Link external or custom apps via OAuth 2.0, OIDC, or SAML, enable 2FA, and invite your team.
* **CTA:** `Get Started Free`

---

## PAGE 3: SOLUTIONS (`/solutions`)

### Section 1: Solutions Hero
* **Eyebrow:** `SOLUTIONS`
* **Headline (H1):** `Built for every department. Ready for every moving industry.`
* **Subheadline:** `Whether you are aligning HR, Operations, IT, and leadership—or coordinating teams across multiple locations—Avanti Hub brings everyone onto the same page.`
* **CTA:** `Get Started Free`

### Section 2: Solutions by Department (4 Alternating Feature Deep-Dives)
1. **For Human Resources — *Make employee management effortless from day one.***
   * **Pain Solved:** No more scattered employee records, manual onboarding checklists, or email-based vacation approvals.
   * **How Avanti Hub Helps:** Unified employee profiles, Google Workspace import, visual Org Chart & Departments View, public holidays, structured leave approval workflows, and complete lifecycle tracking.
2. **For Operations — *Real-time visibility across every team and shift.***
   * **Pain Solved:** Flying blind on who is currently working, who is absent, or how shifts are covered across sites.
   * **How Avanti Hub Helps:** Live availability statuses (`online/offline/idle/absent`), current shift & remaining work-time tracking, multi-team coordination, and instant drag-and-drop team updates.
3. **For IT & Administration — *Centralized access control without the complexity.***
   * **Pain Solved:** Managing disconnected user directories, repetitive password resets, forgotten offboarded accounts, and complex app setups.
   * **How Avanti Hub Helps:** Single Sign-On (SSO), 2FA, granular role-based access, OAuth 2.0 / OIDC / SAML support for external and custom internal apps, real-time security alerts, and full audit history.
4. **For Executive Management — *One dashboard. Complete organizational clarity.***
   * **Pain Solved:** Waiting days for disconnected reports from different department heads.
   * **How Avanti Hub Helps:** Centralized Report Center, weekly performance scores, application adoption analytics to optimize software spend, and real-time organizational visibility.

### Section 3: Solutions by Industry (Interactive Filterable Grid)
* **Headline (H2):** `Powering organizations with real-world operational complexity.`
* **4 Grouped Industry Showcases (covering all 13 documented sectors):**
  * **Enterprise & Multi-Site Organizations:** Unify distributed departments, subteams, and regional offices under one permission model and living org chart.
  * **Logistics, Transportation, Fleet Management & Warehousing/Distribution:** Keep shift-based operations, managers, and dispatch applications synchronized with live availability and fast access control.
  * **Manufacturing & Construction:** Coordinate multi-team hierarchies, shift schedules, leave approvals, and internal operational tools without heavy IT overhead.
  * **Healthcare, Retail, Financial Services, Government, Education & Hospitality:** Enforce consistent SSO + 2FA security, maintain timestamped audit trails, and track software adoption across large, dynamic workforces.

### Section 4: Bottom CTA
* **Headline (H2):** `See how Avanti Hub fits your organization.`
* **CTA:** `Get Started Free` | `Talk to Our Team`

---

## PAGE 4: WHY AVANTI HUB (`/why-avanti-hub`)

### Section 1: Hero
* **Eyebrow:** `WHY AVANTI HUB`
* **Headline (H1):** `Don't buy more tools. Eliminate complexity.`
* **Subheadline:** `Others manage isolated identities, static HR records, or manual timers. Avanti Hub connects the entire organization around your people.`
* **CTA:** `Get Started Free`

### Section 2: The Fragmentation Trap (*Signature Animation #5: 5 Systems → 1 Platform*)
* **Headline (H2):** `Replace five disconnected workflows with one source of truth.`
* **Visual Comparison (Scroll-Triggered Morph):**
  * **The Old Model (5+ Silos):** HR System (employee records) + IAM Tool (logins) + Time/Shift Tracker (hours & schedules) + Email/Spreadsheets (leave approvals) + BI Tool (reports).
  * **The Avanti Hub Model:** One Employee Profile · One Organizational Structure · One Permission Model · One Reporting Dashboard · One Source of Truth.

### Section 3: How Avanti Hub Positions Against Traditional Categories
* **Headline (H2):** `Identity is only part of the picture.`
* **Subheadline:** `Traditional platforms are built around narrow silos. Avanti Hub is optimized for how managers actually run an organization every day.`
* **5 Sharp Positioning Cards:**
  * **vs. Traditional IAM (e.g., Okta):** *Okta secures identities. Avanti Hub connects the entire organization around them—pairing SSO and access with teams, shifts, activity, and reporting.*
  * **vs. Ecosystem Identity Suites (e.g., Microsoft Entra):** *Entra manages identity and access. Avanti Hub brings identity, people, and everyday organizational management together in one simpler platform.*
  * **vs. IT-First Device Suites (e.g., JumpCloud):** *JumpCloud unifies IT infrastructure. Avanti Hub starts with people, teams, applications, workforce operations, and reporting.*
  * **vs. HR-Only Platforms:** *HR systems store employee records. Avanti Hub connects employees directly to their applications, permissions, daily activity, and performance.*
  * **vs. Traditional Time Trackers:** *Time tracking tells you how long. Avanti Hub connects time with teams, shifts, apps, and activity so you understand how work actually happens.*

### Section 4: Positioning Matrix (Clean Glassmorphic Table)
* **Headline (H2):** `Optimized for unification and simplicity.`
* **Disclaimer Note (Required beneath table):** *This overview illustrates platform focus and optimization—showing how Avanti Hub unites everyday organizational, workforce, and access workflows that typically require multiple separate tools.*

| Capability Area | **Avanti Hub** | Traditional IAM (Okta / Entra) | IT Suites (JumpCloud) | HR / Time Tools |
| :--- | :---: | :---: | :---: | :---: |
| **Living Org Chart & Drag-and-Drop** | **Core** | Limited focus | Limited focus | Common (Static) |
| **SSO, 2FA & Role-Based Access** | **Included** | Core | Core | Limited |
| **Google Workspace & Custom Apps** | **Included** | Included | Included | Partial / Limited |
| **Leave Workflows & Shift Tracking** | **Included** | Separate tool needed | Separate tool needed | Core |
| **Automatic Activity & App Adoption** | **Core** | Security / Partial | IT-focused / Partial | Separate / Limited |
| **Unified People + Access + Workforce** | **Core Proposition** | Limited focus | Limited focus | Partial |
| **Simple Everyday Org Management** | **Core Proposition** | Not primary | Not primary | Partial |

### Section 5: What "Better Optimized" Means for Your Business
* **Headline (H2):** `Enterprise control without enterprise complexity.`
* **Checklist Grid (6 concise points):**
  * Fewer systems to pay for, integrate, and maintain
  * Less employee training and zero manual timesheet friction
  * Faster onboarding and instant org-chart restructuring
  * Connected HR, Operations, and IT working on live data
  * Clear software adoption insights to cut wasted licenses
  * Automatic activity intelligence ready for leadership decisions
* **CTA:** `Get Started Free`

---

## PAGE 5: SECURITY & INTEGRATIONS (`/security-integrations`)

### Section 1: Hero
* **Eyebrow:** `SECURITY & INTEGRATIONS`
* **Headline (H1):** `Centralized security. Seamless connectivity.`
* **Subheadline:** `Protect every company application with industry-standard authentication, real-time monitoring, and a complete audit trail—without slowing your teams down.`
* **CTA:** `Get Started Free`
* **Visual (`<MediaSlot id="security-architecture-beam"/>`):** *Signature Animation #4* — Animated architectural mesh showing *Google Workspace → Avanti Hub (SSO + 2FA + RBAC + Audit) → External & Custom Internal Apps*.

### Section 2: Security Pillars (4-Card Glass Grid)
1. **Single Sign-On (SSO):** Eliminate password sprawl by giving every employee one secure entry point to all permitted company applications.
2. **Two-Factor Authentication (2FA):** Enforce verified second-factor authentication across user logins to safeguard company accounts.
3. **Granular Role & Access Management:** Map permissions directly to real departments, teams, subteams, and responsibilities—preventing over-privileged access.
4. **Real-Time Security Monitoring & Alerts:** Receive immediate alerts for login attempts, role or permission changes, and potentially suspicious user activity.

### Section 3: Open Protocol Standards (Technical Confidence Block)
* **Headline (H2):** `Built on proven authentication standards.`
* **3 Clean Protocol Cards (with subtle glowing token/protocol preview graphics):**
  * **OAuth 2.0:** Secure delegated authorization for modern web applications and connected services.
  * **OpenID Connect (OIDC):** Identity layer built on OAuth 2.0 for fast, reliable single sign-on across cloud and custom web apps.
  * **SAML:** Proven enterprise federation standard for connecting third-party, internal, and custom-built organizational systems.

### Section 4: Integrations Ecosystem
* **Headline (H2):** `Connect the tools your organization already runs on.`
* **3 Integration Pillars:**
  * **Google Workspace Native Sync:** Automatically import and synchronize users and groups—eliminating manual directory maintenance and duplicated records.
  * **Broad External Web Applications:** Centralize access, permissions, and usage adoption analytics across the third-party web applications your teams rely on daily.
  * **Internal & Custom Applications:** Never get locked into pre-built catalogs. Connect proprietary, self-hosted, and custom-developed company applications using OAuth 2.0, OIDC, or SAML.

### Section 5: Complete Audit Trail & Accountability
* **Headline (H2):** `Every login. Every role change. Timestamped and traceable.`
* **Copy:** `Avanti Hub maintains a detailed, timestamped Activity Log & History across your organization—giving IT, HR, and administrators a reliable audit trail to review access history, permission updates, and operational changes whenever needed.`
* **CTA:** `Get Started Free` | `Ask About Custom App Integrations` (`/contact`)

---

## PAGE 6: PRICING (`/pricing`)

*(Implementation Note: Exact USD pricing figures are not fixed yet—centralize all numeric plan prices inside `src/config/pricing.ts` with clean placeholders so the owner can edit them in seconds, paired with a smooth animated Monthly/Annual billing toggle.)*

### Section 1: Pricing Hero
* **Eyebrow:** `PRICING`
* **Headline (H1):** `One transparent platform instead of five separate subscriptions.`
* **Subheadline:** `Create your free workspace in under 10 minutes. Scale smoothly as your teams, departments, and connected applications grow.`
* **Billing Toggle:** `Monthly` / `Annual (Save 20%)` (animated sliding toggle with smooth price counter morph).

### Section 2: 3-Tier Pricing Cards
*(Highlight the middle "Growth" tier with `--brand-primary` accent border and subtle glow.)*

1. **Starter** — *For growing teams replacing spreadsheets and fragmented logins.*
   * **Price Token:** `PRICING.starter` (placeholder: `$X / user / month`)
   * **CTA:** `Get Started Free`
   * **Includes:**
     * Centralized User Management & Profiles
     * Interactive Org Chart & Departments View
     * Single Sign-On (SSO) & 2FA
     * Google Workspace User Sync
     * Leave & Request Management (Approval Workflows)
     * Basic Activity Log & History
2. **Growth (Most Popular)** — *For multi-team organizations unifying access, operations, and insights.*
   * **Price Token:** `PRICING.growth` (placeholder: `$Y / user / month`)
   * **CTA:** `Get Started Free`
   * **Includes everything in Starter, plus:**
     * Drag & Drop Org Restructuring & Tree-Structured Subteams
     * Granular Role & Access Management (RBAC)
     * OAuth 2.0, OpenID Connect & SAML Integrations
     * Real-Time Shift Tracking & Remaining Work Time
     * Automatic Activity Monitoring & Security Alerts
     * Application Adoption / Reach Reports & Weekly Performance Reports
     * Centralized Report Center
3. **Enterprise** — *For large and multi-site organizations with custom application ecosystems.*
   * **Price Token:** `Custom Pricing`
   * **CTA:** `Get Started Free` (Secondary: `Contact Sales`)
   * **Includes everything in Growth, plus:**
     * Unlimited Departments, Teams & Multi-Site Hierarchy
     * Custom & Internal Application Integration Assistance (OAuth 2.0 / SAML)
     * Dedicated Onboarding & Organization Migration Support
     * Tailored Security & Audit Reporting Workflows

### Section 3: Consolidation Value Callout (Interactive Savings Strip)
* **Headline (H2):** `Stop paying for overlapping software.`
* **Visual Comparison Pill Row:** `IAM / SSO Tool` + `HR & Leave Tool` + `Shift Scheduler` + `Activity Tracker` + `Reporting Tool` **→ Replaced by 1 Avanti Hub subscription.**

### Section 4: Pricing FAQ (Smooth Animated Accordion)
1. **How long does it take to set up Avanti Hub?**
   *Initial organization setup—including connecting Google Workspace, importing users, structuring teams, and configuring access—takes under 10 minutes and requires no advanced technical expertise.*
2. **Can we connect our internal or custom-built applications?**
   *Yes. Avanti Hub is not limited to off-the-shelf third-party apps. You can connect internal and custom web applications via OAuth 2.0, OpenID Connect, and SAML.*
3. **Does Avanti Hub require employees to manually start and stop timers?**
   *No. Activity monitoring works automatically in the background to power your Report Center, performance insights, and audit trail without adding manual timesheet work.*
4. **Can we restructure teams as our company grows?**
   *Yes. You can build tree-structured teams and subteams and reorganize employees between departments or managers anytime using drag-and-drop directly on the Org Chart.*
5. **Can we switch plans or add users later?**
   *Yes. Your workspace scales automatically as you onboard new employees, departments, or locations.*

---

## PAGE 7: GET STARTED FREE & CONTACT (`/get-started` & `/contact`)

*(Implement as two focused routes sharing a clean split-screen layout: `/get-started` focused on self-serve workspace creation, and `/contact` focused on enterprise/custom integration inquiries.)*

### Route A: Get Started Free (`/get-started`)
* **Left Column (Value & Instant Reassurance):**
  * **Headline (H1):** `Create your free workspace in under 10 minutes.`
  * **3 Reassurance Bullets:**
    * **Sync in seconds:** Import users and groups directly from Google Workspace.
    * **Zero heavy IT setup:** Intuitive dashboard built for everyday managers and admins.
    * **Full visibility immediately:** Use Org Chart, SSO + 2FA, Shifts, Leave, and Report Center in one place.
* **Right Column (Sleek Glassmorphic Workspace Card):**
  * **Form Fields:** Full Name · Work Email · Company Name · Organization Size (`1–25`, `26–100`, `101–500`, `500+`) · Primary Focus (`SSO & Access`, `Org & Workforce Management`, `Full Platform Consolidation`)
  * **Submit Button:** `Get Started Free`
  * **Micro-copy:** `Get started immediately. No complex technical setup required.`

### Route B: Contact Us (`/contact`)
* **Left Column:**
  * **Headline (H1):** `Let's simplify how your organization runs.`
  * **Subheadline:** `Have questions about connecting custom or internal applications via OAuth 2.0 or SAML, rolling out across multiple locations, or migrating from disconnected tools? Our team is here to help.`
  * **Direct Help Cards:** `Technical & Custom App Integrations (OAuth 2.0 / OIDC / SAML)` · `Multi-Site & Enterprise Rollouts` · `General Product Questions`
* **Right Column (Contact Form):**
  * **Form Fields:** Full Name · Work Email · Company Name · Inquiry Type (`Custom / Internal App Integration`, `Enterprise Plan`, `Product Walkthrough`, `Support`) · Message
  * **Submit Button:** `Send Message`