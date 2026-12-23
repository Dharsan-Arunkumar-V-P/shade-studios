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

## Project continuity

Before starting, read [START_HERE.md](START_HERE.md). At the end of each work session, update [PROJECT_STATUS.md](PROJECT_STATUS.md), [CHANGELOG.md](CHANGELOG.md) and [NEXT_TASK.md](NEXT_TASK.md) so work can resume without reconstructing the whole conversation.
