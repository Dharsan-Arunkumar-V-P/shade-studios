# Decisions

Record durable project decisions here. Add the date and rationale when changing one.

## Website identity and positioning (approved 2026-12-24)
- The website at shadestudios.me is the personal portfolio and creative universe of Dharsan Arunkumar V P, professionally known as Shade.
- It contains two distinct but connected worlds: **The Artist** and **The Venture**.
- Professional positioning: **Creative Strategy × Product Design × Technology.**
- The homepage's first priority is professional credibility and selected work; it introduces The Venture and The Artist after the work and capabilities.
- The earlier line “We make businesses make sense” and strategy-led creative technology studio description may inform Shade Studios messaging, but do not define the full identity of the personal website.

## Worlds and capabilities
- **The Artist:** music and releases; digital artwork and visual collections; personal creative experiments; creative philosophy, interests and stories; selected Instagram artwork integration.
- **The Venture:** professional portfolio and case studies; creative strategy and branding; UI/UX and product design; digital systems and development; Shade Studios and client services; The Caretaker, future products and other ventures.
- Capabilities are expressed professionally as creative strategy and branding, UI/UX and product design, and digital systems and development.

## Sitemap (approved 2026-12-24)
- `/` — identity and positioning; selected work; capabilities; The Venture introduction; The Artist introduction; concise about/contact close.
- `/work` — curated portfolio and evidence-led case studies.
- `/about` — Shade's story, philosophy, interests, experience and working method.
- `/artist` — music, visual art, experiments, stories and curated Instagram artwork.
- `/venture` — Shade Studios, client services, venture work, The Caretaker, future products and other ventures.
- `/contact` — direct professional enquiries and collaboration.
- Detailed route purposes and homepage section order are maintained in `README.md`.

## Visual identity
- Cosmic Black: `#09090D`
- Bone White: `#F4F0E8`
- Champagne Yellow: `#EBD49A`
- Direction: **celestial editorialism**. Use the crescent moon as the recurring primary motif, supported by constellations, orbital diagrams, eclipses and nebula-inspired gradients.
- Give The Artist and The Venture distinct atmospheres while sharing typography, navigation and the design-system foundation.
- Motion is smooth, lightweight, atmospheric and purposeful. Avoid excessive animation, generic particle effects and scroll hijacking; respect reduced-motion preferences.
- Support phones, tablets, laptops, desktops and ultrawide screens. Prioritize accessibility and legibility alongside art direction.

## Method
S.H.A.D.E. — Study, Hypothesize, Architect, Design & Develop, Evaluate.

## Legacy website
The previous website was never released. It is a reference source only, not the production baseline.

## Technical stack (approved 2026-12-24)
- Next.js App Router, React, TypeScript and Tailwind CSS.
- Motion for React for interface motion; use GSAP selectively when justified by a specific need.
- Lucide React for icons; MDX where appropriate for editorial and case-study content.
- pnpm, GitHub and Vercel.
- Prefer server components; add client components only for interactive behavior.
- Prioritize accessibility, responsiveness, performance and maintainability.
- The stack is implemented in this repository; database credentials, user-provided content/assets and deployment infrastructure remain external setup tasks.

## CMS and content security (implemented 2026-12-24)
- Payload CMS 3.91.0 is integrated into the existing Next.js App Router app at `/admin`; this is not a separate application.
- PostgreSQL is the selected content database. Public server-rendered routes use the Payload Local API with access control enabled; public reads are limited to published, non-archived content.
- One owner account uses Payload auth, HTTP-only session cookies, a production-only Secure cookie, SameSite Strict, an eight-hour token lifetime and Payload login lockout. Public registration and public user-collection creation are disabled. The sole owner is provisioned by the first verified Google sign-in for the authorized account (`shadeddak69@gmail.com`); no local password CLI script exists.
- Portfolio, Music, Artwork, Videos, Documents and Media collections plus a Website Settings global are configured. Uploads default private, documents require explicit public-download authorization, and local storage is Git-ignored.
- The S3-compatible Payload adapter is optional and disabled until the owner supplies a bucket and credentials. No database, owner account, paid infrastructure or deployment was activated.
- See `CMS_SETUP.md` for environment configuration, migration, storage, backup, cost and verification guidance. Live security and publishing integration tests require PostgreSQL and owner-provided local environment variables.
