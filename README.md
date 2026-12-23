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

## Responsive and cross-device experience

The website must deliver a polished, usable experience across current phones, tablets, laptops, desktops, and large displays. Responsive design is a core acceptance requirement, not a later polish task.

### Device and viewport coverage

- Support narrow phones from approximately 320 CSS px wide, common phones around 360–430 px, tablets in portrait and landscape, laptops, desktop monitors, and ultrawide displays.
- Use fluid layouts, CSS Grid/Flexbox, relative units, and content-driven breakpoints rather than designing for a few fixed device models.
- Establish and document project breakpoints based on content needs; do not assume one breakpoint system fits every component.
- Prevent horizontal overflow, clipped content, overlapping controls, and unreadably long text at every supported width.
- Respect safe-area insets on notched phones and ensure layouts work in portrait and landscape orientations.

### Interaction and accessibility across devices

- Make all navigation, menus, galleries, forms, and key actions work with touch, mouse, keyboard, and assistive technologies.
- Never make essential information or actions hover-only. Provide tap and keyboard alternatives.
- Use comfortably sized touch targets (aim for at least 44 × 44 CSS px where practical) with adequate spacing.
- Support visible keyboard focus, semantic structure, accessible names, sufficient contrast, and reduced-motion preferences.
- Ensure typography, spacing, buttons, and form controls scale sensibly without requiring pinch-zoom.
- Use responsive navigation appropriate to available space, while keeping primary contact and enquiry actions easy to find.

### Performance and media

- Use responsive images with appropriate sizes and modern formats; avoid downloading desktop-sized media on small screens.
- Lazy-load below-the-fold media where appropriate and reserve layout space to prevent layout shifts.
- Keep animation purposeful and adapt or reduce it on low-powered devices and when reduced motion is requested.
- Test font loading, video behaviour, and image crops on real mobile-sized viewports and slower connections.
- Maintain good Core Web Vitals and avoid unnecessary client-side JavaScript.

### Responsive quality assurance

- Validate representative widths including 320, 360, 390, 430, 768, 1024, 1280, 1440, and 1920 CSS px, plus intermediate widths.
- Test both orientations on phones and tablets, browser zoom, keyboard-only navigation, touch interaction, and reduced-motion settings.
- Use Playwright for automated viewport and critical-flow checks, supplemented by manual testing in real browsers and at least one physical phone.
- No page is complete until its layout, content hierarchy, navigation, forms, and interactions have been checked across phone, tablet, laptop, desktop, and large-screen layouts.

## Project continuity

Before starting, read [START_HERE.md](START_HERE.md). At the end of each work session, update [NEXT_TASK.md](NEXT_TASK.md) so work can resume without reconstructing the whole conversation.
