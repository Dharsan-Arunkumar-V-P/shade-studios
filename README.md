# Shade Studios — shadestudios.me

The personal portfolio and creative universe of **Dharsan Arunkumar V P**, professionally known as **Shade**. It brings together two connected worlds: **The Artist** and **The Venture**.

**Professional positioning:** Creative Strategy × Product Design × Technology.

The homepage leads with professional credibility and selected work, then introduces both worlds. The experience should feel like celestial editorialism: distinctive and atmospheric, yet clear, accessible, responsive, fast and easy to navigate.

## Sitemap and content hierarchy

### `/` — Home
Establish Shade's identity and professional value, surface selected work first, then provide clear entry points to The Venture and The Artist. Section order:
1. **Identity and positioning** — introduce Shade and Creative Strategy × Product Design × Technology.
2. **Selected work** — lead with strongest case studies and clear outcomes, linking to `/work`.
3. **Capabilities** — creative strategy and branding, UI/UX and product design, and digital systems and development.
4. **The Venture** — introduce Shade Studios, services, The Caretaker and future ventures; link to `/venture`.
5. **The Artist** — introduce music, visual art and personal creative explorations; link to `/artist`.
6. **About and contact close** — a concise personal note and clear enquiry path to `/about` and `/contact`.

Professional portfolio discovery is the homepage's first priority. The Artist and Venture worlds follow the credibility and work content rather than competing with it.

### `/work` — Selected work and case studies
Present a curated portfolio demonstrating strategy, branding, product/UI/UX design and technology. Each case study should foreground the context or challenge, Shade's role and approach, the solution, and meaningful outcomes. Prioritize depth and evidence over an exhaustive project list.

### `/about` — About Shade
Explain Dharsan's story, creative philosophy, interests, experience and S.H.A.D.E. working method. Connect the personal perspective to the professional practice without conflating the two worlds.

### `/artist` — The Artist
Collect music and releases, digital artwork and visual collections, personal experiments, creative philosophy, interests and stories. Instagram artwork integration can surface selected work while keeping the page curated and cohesive.

### `/venture` — The Venture
Present Shade's entrepreneurial and client-facing work: Shade Studios and its services, venture case studies, The Caretaker, future products and other ventures. Make the relationship between strategy, design and technology explicit.

### `/contact` — Contact
Provide a direct, low-friction path for professional enquiries and collaborations, with clear contact details and any relevant enquiry guidance.

## Visual and interaction direction

- **Palette:** Cosmic Black `#09090D`, Bone White `#F4F0E8`, Champagne Yellow `#EBD49A`.
- **Primary motif:** crescent moon; supporting motifs include constellations, orbital diagrams, eclipses and nebula-inspired gradients.
- **Two atmospheres:** The Artist and The Venture have distinct visual expressions within a shared typography, navigation and design-system foundation.
- **Motion:** smooth, lightweight, atmospheric and purposeful. Avoid excessive animation, generic particle effects and scroll hijacking; respect reduced-motion preferences.
- **Responsive reach:** design for phones, tablets, laptops, desktops and ultrawide screens.

## Technical direction

- Next.js App Router, React and TypeScript.
- Tailwind CSS for styling; Motion for React for purposeful interface motion.
- GSAP selectively, only where it clearly improves a specific experience.
- Lucide React for interface icons; MDX where it suits editorial or case-study content.
- Payload CMS integrated into the same Next.js application at `/admin`, PostgreSQL for content, server-side Local API reads, and local uploads during development. Owner security, database setup, migrations, backups and optional S3/R2 are documented in [CMS_SETUP.md](CMS_SETUP.md).
- pnpm for package management; GitHub for source control; Vercel for deployment.
- Prefer server components; use client components only for interactive behavior.
- Prioritize accessibility, performance, responsiveness and maintainability.

## Content management

The public site and Payload admin share the Next.js application. Published portfolio, music, artwork and video content is read on the server; draft content and admin operations require the owner account. Public media and downloadable documents require explicit publication/access settings. The local environment needs PostgreSQL and private environment variables before `/admin` can authenticate or persist data. No owner account, database credentials, media or third-party services are checked in. Follow [CMS_SETUP.md](CMS_SETUP.md) to configure the local database, create the first owner safely, run migrations and plan backups.

The six public routes are implemented at `/`, `/work`, `/about`, `/artist`, `/venture` and `/contact`. Portfolio, Artist, Venture, About, Contact and footer sections read the relevant published CMS data server-side and retain an honest empty/editorial state until verified content is published. The admin dashboard is at `/admin`; it remains unavailable for sign-in until local `DATABASE_URL` and `PAYLOAD_SECRET` values are configured.

## Working method: S.H.A.D.E.

1. **Study** the business, audience, information and systems.
2. **Hypothesize** the problem and opportunities.
3. **Architect** the information, experience and solution.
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

Before starting, read [START_HERE.md](START_HERE.md). At the end of each work session, update [PROJECT_STATUS.md](PROJECT_STATUS.md), [CHANGELOG.md](CHANGELOG.md) and [NEXT_TASK.md](NEXT_TASK.md) so work can resume without reconstructing the whole conversation.
