# Project Status

**Status:** Public website and owner-facing content-management dashboard implemented; production infrastructure and authenticated verification remain
**Last updated:** 2026-12-28

## Completed
- Confirmed this repository is the clean foundation for shadestudios.me, the personal portfolio and creative universe of Dharsan Arunkumar V P (Shade).
- Established the connected worlds: The Artist and The Venture.
- Approved professional positioning: Creative Strategy × Product Design × Technology.
- Defined the six-route sitemap and homepage hierarchy, leading with professional credibility and selected work before introducing both worlds.
- Approved the celestial editorial visual direction, shared design-system foundation, and technical stack; details are recorded in `DECISIONS.md` and `README.md`.
- Created `HOMEPAGE_WIREFRAME.md` with desktop-first section specifications, proposed copy, asset requirements, motion behavior and responsive adaptations for the header, hero, selected work, both worlds, About, Contact/footer and scroll transitions.
- Documented content/asset gaps and a no-fabrication rule for project claims, metrics, roles and results.
- Clarified that the older unreleased website is reference material only.
- Implemented the Next.js App Router website and all six public routes, a responsive editorial design system, dimensional lazy-loaded crescent, local music-player architecture and SEO routes.
- Integrated Payload 3.91.0, PostgreSQL, owner-only authentication/access policies, protected uploads/documents, published-content server loaders, six collections and Website Settings; branded the built-in admin graphics and generated Payload types/import map.
- Added optional S3-compatible storage configuration, local upload isolation, migration/backup setup and owner bootstrap documentation. No secrets are committed; no owner account or production infrastructure has been provisioned.
- Verified TypeScript, ESLint and production build; smoke-tested `/`, `/work`, `/about`, `/artist`, `/venture`, `/contact`, `/robots.txt` and `/sitemap.xml` locally. Confirmed the owner bootstrap refuses to run without local strong credentials.
- Provisioned a local PostgreSQL 16 database via Docker (`shade-studios-postgres`, published on `127.0.0.1:5432`), created the Git-ignored `.env` with a generated `PAYLOAD_SECRET`, and confirmed Payload pushes its schema and serves the branded admin UI at `/admin`.
- Hardened CMS fallback behavior so unpublished portfolio items cannot reappear from the local seed; made CMS read failures visible in server logs, corrected production CORS origins, and made incomplete S3 settings fail fast.
- Fixed audio-player source changes, stale play-promise races, invalid seeking/volume values and duplicate release reads; added published case studies to the live sitemap and aligned robots rules and portfolio categories.
- Expanded the persistent local music player to three tracks: **TIDES OF RAAVAHR** (featured, Released), **BUTTERFLY — SIDES OF ME** (Unreleased Demo / Exclusive Demo), and **Warmup For Revenge [Ft.Aryanprod] AlefEP x Intruder Fusion** (Released; named from the supplied file). The playlist is sourced only from `src/data/music.ts`; it does not merge CMS releases or invent album, date or artist metadata.
- Replaced Butterfly's misplaced artwork with the supplied profile image and preserved its previous image unchanged for Warmup. Added a YouTube icon/link to the existing Shade Studios channel in the player. Browser checks confirmed all tracks load and play, controls and navigation persistence work, the demo is clearly labelled, artwork loads sharply, and the widget fits mobile and desktop.
- Replaced Payload's password login with branded Google-only authentication restricted to `shadeddak69@gmail.com`, PKCE/state-protected OAuth, and hashed, revocable server-side sessions. Local password authentication and public registration are disabled.
- Configured the local Google OAuth client values in the Git-ignored `.env`; the implemented callback remains `http://localhost:3000/api/auth/google/callback`. The authorized owner restriction remains in place.
- Replaced the default Payload dashboard with a branded visual website manager for page previews, Website Settings, media, documents, Artist content, and the existing portfolio image-replacement keys.
- Saved the supplied `ss_logo.png` and `ss_logo_transparent.png` originals unchanged under `public/brand/`. The complete transparent lockup now appears in the sidebar, dashboard, login, public header/footer and cinematic loader, including the compact sidebar state; lossless display assets preserve the artwork and proportions. The black-background original is retained for full-bleed black use.
- Refined the admin typography with bundled Poppins, roughly 2px larger interface text, semibold headings, and more comfortable line-height and spacing while retaining the existing dashboard layout.
- Organized Website Settings into page-oriented tabs without changing stored field paths. The public experience now has a reduced-motion-aware, one-time cinematic logo intro and a lightweight route-loading indicator that does not replay the intro during internal navigation.
- Improved admin navigation/form readability and clarified the existing hybrid editing workflow: copy, contact links, SEO, Artist collections, media and documents are CMS-managed; portfolio narratives remain code-owned.
- Verified the Work and Artist layouts at 320px, 375px and 390px after the responsive fixes; public routes and protected unauthenticated API behavior were smoke-tested.
- Optimized the existing Motion reveals with `LazyMotion`/`domAnimation`; the analyzer's Motion module contribution fell from 76.9 KB to 47.7 KB compressed (29.2 KB, about 38%). Constellation motion pauses outside the viewport, and the Three.js crescent canvas is mounted only while visible on larger fine-pointer displays; mobile, reduced-motion and unsupported-WebGL cases use the CSS crescent.
- Ran Next.js's built-in bundle analyzer without adding a dependency. The largest lazy crescent chunk is 899.8 KB raw / 237.8 KB compressed in the analyzer (about 240 KB transferred in the production browser); it remains dynamically loaded and is not requested by the tested 390px mobile or reduced-motion experience. The production browser measured 185.6 KB of encoded JavaScript before the desktop canvas chunk loaded and 423 KB after it loaded. A cold production first-contentful-paint sample was 3.29 seconds; no comparable pre-change timing was captured, so no FCP improvement is claimed.
- Built successfully and browser-checked `/`, `/work`, `/about`, `/artist`, `/venture`, `/contact`, and all three existing case studies; each returned HTTP 200 with its expected heading. Verified the logo asset loads at its native 1785×308 dimensions, the intro exits, internal navigation does not replay it, the 390px layout has no horizontal overflow, and reduced motion removes the intro quickly and keeps the static crescent. The browser still reports the non-blocking upstream `THREE.Clock` deprecation from `@react-three/fiber` 9.8.2.
- Audited app storage and tracking: before consent was added, the site had no local/session storage use, analytics provider, marketing pixel or analytics script. The only app cookies are the essential owner session (`shade-admin-session`, HttpOnly, SameSite=Lax, production Secure) and short-lived Google OAuth state/nonce/PKCE verifier cookies (HttpOnly, SameSite=Lax, production Secure); external Google OAuth and YouTube/Instagram embeds use their own domains.
- Added the responsive cookie banner with the requested copy and buttons, persistent analytics/marketing preferences, a footer settings link, and change/withdraw controls. `GOT IT` stores analytics consent only; `NO THANKS` rejects both optional categories. No analytics provider was added, and YouTube/Instagram embeds now load only after optional media/marketing consent; essential authentication cookies are unchanged.
- Browser-verified acceptance, rejection, persistence, reopening/settings changes and withdrawal; no optional tracker scripts or third-party embeds loaded after rejection, and revoking media consent removed active embeds. Checked the banner/settings panel at 390px and 320px, the owner login gate, OAuth redirect/security cookie issuance after rejection, all public pages/case studies, lint, typecheck and production build.

## Deferred: Shade Intelligence
- No AI assistant or live code execution has been added. Future requests should be translated server-side into typed, allowlisted content proposals; code/design changes should be diffs in an isolated Git branch/preview, never executable prompts against production.
- Require the existing owner-only admin session, a server-held provider key, rate limits and an auditable proposal. Show before/after previews and require explicit approval; publish CMS edits through Payload versioning and deliver code changes through a GitHub PR, preserving rollback through Payload versions or Git history.
- Required before implementation: a provider API account/key with spending limits, secure server-side secret storage, and an isolated preview runner/deployment with no production credentials and restricted network access. A narrowly scoped GitHub App credential is needed only if proposal-to-PR automation is desired.
- Cost illustration, not a provider commitment: at the current standard `gpt-5.4-mini` rate of $0.75/1M input tokens and $4.50/1M output tokens, 200 monthly proposals averaging 6,000 input + 1,500 output tokens would cost about **$2.25/month** in model tokens. This excludes preview compute, retries, image generation and future rate changes; see [OpenAI API pricing](https://developers.openai.com/api/docs/pricing/) (checked 2026-12-27).
- GSAP and `@gsap/react` were not added because the current reveal and logo timelines are simple enough for existing Motion and CSS. Lenis was not added because native anchor scrolling and scroll restoration already work; adding another scroll loop would increase accessibility and integration risk without a measured need. Rive remains deferred until a specific interactive vector asset justifies it.

## In progress
- Owner Google OAuth configured in `.env`; awaiting interactive sign-in and end-to-end verification (dashboard access, logout, content publishing, asset replacement, unauthorized-account rejection).
- 2027-01-01 infrastructure handover: `pnpm typecheck`, `pnpm lint`, and `pnpm build` pass; the obsolete Payload import-map suppressions were removed and the shared public logo reference was corrected to `public/brand/ss_logo_transparent.png`.

## Not started
- Live database-backed tests for Google owner login, session revocation, collection access, draft/publish/unpublish, file access and cache invalidation (still **not started**).
- Approved portrait, résumé PDF, case-study evidence/assets, social profiles and contact details.
- Full responsive browser sweep and final accessibility review with approved production content.
- Production PostgreSQL/object storage, backups, provider cost review, deployment and domain connection.

Update this file whenever a meaningful project milestone changes.

## Monetization foundation � 31 December 2026
- Added consent-gated Google Analytics 4 integration. It requires NEXT_PUBLIC_GA_ID and loads only after analytics consent; client-side route page views are tracked. No Measurement ID has been configured yet, so no analytics data is collected at present.
- Added /resources, /privacy, /affiliate-disclosure and /terms pages, footer links, and sitemap entries. Resource links are ordinary non-affiliate links until programme approvals and tracking URLs exist.
- Updated canonical URL fallback and .env.example for www.shadestudios.app. Vercel environment variables must be checked separately.
- Added MONETIZATION_PLAN.md with revenue channels, AdSense prerequisites, affiliate programme candidates, consent/disclosure requirements, measurement plan and cost guardrails.
- AdSense is not activated; no publisher ID or approval exists. Affiliate tracking is not active. Do not imply revenue is already being earned.
