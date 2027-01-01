# Shade Studios — Shared Project Context

> Last verified: 2027-01-01  
> Source of truth: the `main` branch of this repository.  
> Purpose: durable handover context for ChatGPT, VS Code Copilot, Cline and future contributors.

## 1. Project identity

Shade Studios is the portfolio and creative venture platform for Shade. It brings together two connected worlds:

- **The Venture:** creative strategy, branding, product/UI/UX design, digital systems and client work.
- **The Artist:** music, visual art, experiments and personal creative work.

Professional positioning: **Creative Strategy × Product Design × Technology**.

The site is portfolio-first. Lead with professional credibility and selected work, then introduce The Venture and The Artist. Keep claims, roles, metrics, outcomes, dates, testimonials and client details evidence-based. Never invent portfolio facts.

## 2. Brand and visual direction

- Core palette: Cosmic/Obsidian Black `#09090D`, Bone White `#F4F0E8`, Champagne Yellow `#EBD49A`.
- Electric purple is a restrained accent where the current design system uses it.
- Signature motif: crescent moon; supporting visual language may include constellations, orbital diagrams, eclipses and nebula gradients.
- Typography: Sugo Display for display moments; Montserrat/Poppins for supporting interface and body typography, following the actual component/page styles.
- Tone: premium, atmospheric, editorial, precise and distinctive. Avoid generic template styling, floral motifs, random particle effects and visual clutter.
- Motion should be purposeful, lightweight and reduced-motion aware. Preserve keyboard, touch and assistive-technology access.
- The approved transparent full lockup is `public/brand/ss_logo_transparent.png` (2172 × 724). Shared component: `src/components/shared/brand-logo.tsx`. Preserve its aspect ratio. Other source assets remain in `public/brand/`.

## 3. Current architecture

| Area | Implementation |
|---|---|
| Framework | Next.js 16 App Router |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Motion | Motion for React; Three.js / React Three Fiber for the dimensional crescent |
| CMS | Payload CMS 3.91.0 integrated into the same Next.js app |
| Database | PostgreSQL via `@payloadcms/db-postgres` |
| Rich text | Payload Lexical |
| Media storage | Local filesystem in development; optional S3-compatible storage via `@payloadcms/storage-s3` |
| Package manager | pnpm 10.34.10 |
| Hosting | Vercel |
| Source control | GitHub |

Node engine requirement: `>=20.18.1`.

Important project scripts:
- `pnpm dev`
- `pnpm typecheck`
- `pnpm lint`
- `pnpm build`
- `pnpm payload:types`
- `pnpm payload:importmap`
- `pnpm payload:migrate:status`
- `pnpm payload:migrate:create`
- `pnpm payload:migrate`

Use server components by default. Introduce client components only for real interactivity.

## 4. Routes and content architecture

Public routes:
- `/` — Home
- `/work` — selected work and case studies
- `/about` — biography, practice and experience
- `/artist` — music and visual art
- `/venture` — studio, services and ventures
- `/contact` — professional enquiries

Additional routes include resources, legal/disclosure pages, sitemap and robots endpoints. Payload admin is mounted at `/admin`.

Portfolio case-study narratives and project data are code-owned in `src/data/projects.ts`; CMS records must not silently override or fabricate those facts. Music seed data is in `src/data/music.ts`; site-wide seed content is in `src/data/site.ts`. Check the current source before changing content ownership.

## 5. Payload CMS and security

Payload configuration: `src/payload.config.ts`. Admin UI and API are integrated into the Next.js application. The current collections include Users, AdminSessions, Portfolio (legacy/read-only), Music, Artwork, Videos, Documents and Media; Website Settings is a global.

The admin authentication design is Google OIDC with a single allowlisted owner identity and revocable server-side sessions. Password login and public registration are disabled. Do not weaken the allowlist, session checks, collection access rules or private-file controls.

Access rules documented in `CMS_SETUP.md`:
- Draft content and mutations are owner-only.
- Public Artist content must be published and meet its collection's public visibility rules.
- Media requires explicit public status to be publicly served.
- Documents require both publication and explicit public-download permission.
- Private documents must remain behind Payload access control.
- Keep Payload S3 access control enabled; never make private documents public through bucket ACLs.

Local uploads are stored under ignored `storage/` paths. Vercel serverless filesystem storage is not durable across deployments. S3-compatible object storage is optional and activates only when the required bucket and credentials are configured. Incomplete S3 configuration fails fast.

Never expose secrets in code, docs, chat, browser bundles or Git. `.env*` is ignored except `.env.example`. Do not read, print, commit or request the contents of local `.env` files.

## 6. Production and deployment — verified vs pending

Production domain: `https://www.shadestudios.app`. Vercel alias: `https://shade-studios.vercel.app`.

Verified on 2027-01-01:
- GitHub PR #3 is merged into `main`.
- Merge commit: `f20bf86b5b90d3c1b40064c31b8b8a88447fa7f3`.
- PR head commit: `a4885bee45c0a891fdb9b846ba9b3389a3d8380b`.
- The PR screenshot showed two checks passed. Copilot's review itself could not complete because the review requester had insufficient quota.
- Copilot reported `pnpm typecheck`, `pnpm lint` and `pnpm build` passed on the feature branch.
- Production homepage `https://www.shadestudios.app` returned HTTP 200 from Vercel and its HTML preloaded `/brand/ss_logo_transparent.png`.
- GitHub's push workflow-run lookup for the merge commit returned no runs. This does not prove whether Vercel deployed; verify deployment state in Vercel.

Still requiring owner-led or live verification:
- Confirm the latest production deployment is built from the merged `main` commit.
- Complete interactive Google OAuth sign-in on production.
- Verify authorized owner access, rejected non-owner access, session persistence, logout/revocation and re-login.
- Verify CMS draft → publish → public read → unpublish, media replacement, public media and private document access.
- Confirm production PostgreSQL connection, migration status, backups and restore plan.
- Confirm durable object storage is configured and tested. The S3 adapter exists in code, but production bucket and credentials were not verified.
- Confirm GA4 consent-gated tracking in the live site and inspect the actual Vercel environment variable and GA4 Realtime data. Documentation has conflicting historical notes about whether a measurement ID is configured; do not assume it is active.
- Review canonical domain, OAuth redirect URI and production environment variables in Vercel/Google Cloud without disclosing secret values.

A successful homepage response does not prove CMS authentication, database writes, media persistence or analytics are operational.

## 7. Analytics, consent and monetization

The repository includes consent controls and pages for resources, privacy, affiliate disclosure and terms. Analytics/marketing scripts and third-party embeds are intended to respect consent. Verify current implementation before changing it.

Monetization channels are planned, not automatically active:
- Client services and creative engagements.
- Digital products/resources.
- Affiliate links after programme approval and disclosure.
- AdSense only after eligibility, approval and implementation.

Do not claim revenue, affiliate tracking or AdSense approval unless verified. Keep the site portfolio-first and prioritize actual client conversion.

## 8. Asset system and approvals

Start with `ASSET_MAPPING_REPORT.md` for exact asset paths, dimensions, source relationships, crop risks and desktop-only candidates.

Key rules:
- Repository assets under `public/` are available to the application; desktop-only files are not available to GitHub agents until deliberately added.
- Do not add personal certificates, private documents, unapproved portraits, or desktop files just because they appear in an inventory.
- Verify image identity, rights, resolution and owner approval before publishing.
- Preserve original artwork; create deliberate card-safe crops rather than destructively cropping important poster text or stretching images.
- The logo reference is now corrected. The former broken path `/brand/shade-studios-logo.webp` must not be reintroduced.

## 9. Project documents — read in this order

1. `PROJECT_CONTEXT.md` — this shared handover and verified status.
2. `NEXT_TASK.md` — immediate task and acceptance criteria.
3. `PROJECT_STATUS.md` — milestone history and remaining work.
4. `ASSET_MAPPING_REPORT.md` — exact asset inventory and visual risks.
5. `CMS_SETUP.md` — local setup, authentication, access rules, migrations and backups.
6. `README.md` — product direction, sitemap and design principles.
7. `CHANGELOG.md` and `DECISIONS.md` — implementation history and recorded decisions.

If documents conflict, prefer the current source code and latest verified deployment evidence, then update the stale documentation. Explicitly label assumptions and unverified items.

## 10. Git and agent collaboration protocol

- GitHub `main` is the shared source of truth. ChatGPT can inspect committed/pushed code; local uncommitted files are not visible through GitHub.
- Work on a focused feature branch. Inspect `git status`, branch and recent commits before editing.
- Preserve existing user work and the custom admin dashboard. Do not overwrite, recreate or redesign established systems without a scoped reason.
- Do not force-push, reset shared history, or merge unrelated work.
- Run typecheck, lint and production build before proposing a merge. Report exact commands and results.
- Commit and push completed work to a feature branch; open a PR with a concise summary, risks and test evidence.
- Never include `.env`, credentials, tokens, private personal documents, unapproved desktop assets, generated secrets or local database dumps.
- Do not claim a task is complete based only on source changes. Distinguish static checks, local browser checks, production HTTP checks and end-to-end owner verification.
- Update `PROJECT_CONTEXT.md`, `PROJECT_STATUS.md`, `NEXT_TASK.md` and `CHANGELOG.md` when a meaningful milestone changes. Keep statements dated and evidence-based.

## 11. Immediate priority

Complete the production readiness verification described in `NEXT_TASK.md` and `CMS_SETUP.md`: confirm deployment provenance, test the real owner OAuth flow and protected CMS workflows, then verify persistent production database and media storage. Keep unresolved items visible until tested.
