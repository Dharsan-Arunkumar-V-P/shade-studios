# Shade Studios

**We make businesses make sense.**

Shade Studios is a strategy-led creative technology studio. We turn complex ideas, scattered information, and business challenges into clear strategies, meaningful experiences, and intelligent digital solutions.

## Project direction

This repository is the clean foundation for the new Shade Studios website.

The earlier website files were experimental, unreleased work shared as visual and structural reference. They are not the production website and do not constrain this rebuild.

## Core capabilities

- **Strategy & Intelligence** — research, positioning, and communication strategy.
- **Information & Experience** — information architecture, editorial design, presentations, data visualization, and UX/UI.
- **Digital Systems & Engineering** — websites, dashboards, digital products, and workflow automation.

## Brand foundation

- Cosmic Black — `#09090D`
- Bone White — `#F4F0E8`
- Champagne Yellow — `#EBD49A`

## Working method: S.H.A.D.E.

1. **Study** the business, audience, information, and systems.
2. **Hypothesize** the problem and opportunities.
3. **Architect** the information, experience, and solution.
4. **Design & Develop** the work.
5. **Evaluate** the result.


## Technical direction

The website will use a modern, TypeScript-first stack selected for performance, maintainability, SEO, visual flexibility, and future product capabilities.

| Layer | Selected technology | Purpose |
|---|---|---|
| Framework | Next.js 16 (App Router) | Routing, rendering, server components, metadata |
| UI runtime | React 19 | Component-based interface |
| Language | TypeScript | Type safety and maintainability |
| Styling | Tailwind CSS 4 | Responsive design system |
| UI primitives | shadcn/ui + Radix UI | Accessible components, used selectively |
| Motion | Motion for React | Interface transitions and interaction |
| Advanced animation | GSAP, only when justified | Complex art-directed timelines |
| Icons | Lucide React | Consistent iconography |
| Content | MDX | Editorial content and case studies |
| Forms | React Hook Form + Zod | Validated enquiry forms |
| Testing | Vitest + Playwright | Unit/component and end-to-end testing |
| Package manager | pnpm | Dependency management |
| Version control | Git + GitHub | Source history and collaboration |
| Hosting | Vercel | Next.js deployment and preview environments |

**Version policy:** At project setup, use stable, mutually compatible releases and pin them in the package-manager lockfile. Do not blindly upgrade major versions mid-build.

### Architecture principles

- Prefer server components and server rendering by default; use client components only for genuinely interactive UI.
- Keep the initial website lean. Do not introduce a database, authentication, payments, or AI integrations until a defined feature requires them.
- Use semantic HTML, accessible interactions, responsive layouts, and reduced-motion support.
- Optimise images, fonts, scripts, metadata, and Core Web Vitals from the beginning.
- Separate content from presentation so case studies and articles can grow without rebuilding layouts.
- Build reusable components around the studio's visual identity; avoid generic component-library styling.
- Keep secrets out of Git. Provide an `.env.example` containing variable names and safe placeholders only.

### Future integrations (not part of the initial build)

- **Supabase:** PostgreSQL, authentication, and storage only when client portals, accounts, or persistent data are needed.
- **Payments / commerce:** Choose a provider only after a real catalogue and checkout scope are approved.
- **Agami AI and automation:** Consider after the core website and privacy/security requirements are established.

### Deployment decision

Use **Vercel** to host the Next.js application and connect `shadestudios.me` after the first deployment. GitHub remains the source-control repository, not the production host.

GitHub Pages is not the target deployment for this architecture because static-export mode cannot run Next.js server-dependent features. A static export remains possible only if the project later has a strict static-only requirement.

## Design and portfolio references

Use the supplied *Portfolio Layout Playbook* as a decision-making reference, not a rigid template.

- Use a 12-column grid to create deliberate asymmetry and hierarchy.
- Selectively use asymmetric splits, spanning headlines, editorial text placement, image bleed, staggered media, and wide/narrow section rhythm.
- Choose a portfolio format based on the studio's strongest proof and audience; do not copy a format just because it looks impressive.
- Make the studio's value clear in the first screen, give the strongest work prominence, and keep contact access obvious.
- Design mobile layouts intentionally. Do not rely on desktop hover interactions or obstruct normal navigation with horizontal scrolling.
- Apply restraint: one well-chosen layout move per section is usually stronger than stacking every technique.

Useful playbook references: layout techniques (pp. 5–11), technique selection (p. 14), format selection and trade-offs (pp. 16–17), homepage hierarchy and card patterns (pp. 24–25), mobile adaptation and launch checklist (pp. 26–27).

## Legacy website reference

The unreleased Google AI Studio website ZIP is reference material only. Preserve it untouched; selectively evaluate reusable ideas, assets, and interactions. Do not use it as the production codebase or overwrite it.

## Project continuity

Before starting, read [START_HERE.md](START_HERE.md). At the end of each work session, update [NEXT_TASK.md](NEXT_TASK.md) so work can resume without reconstructing the whole conversation.
