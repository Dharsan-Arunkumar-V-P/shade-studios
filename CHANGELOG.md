# Changelog

## 2026-12-29
- Configured environment variables for authenticated CMS verification (`.env` with Google OAuth client, PostgreSQL, Payload secret).
- Completed owner Google OAuth flow setup; interactive sign-in pending.
- Updated PROJECT_STATUS.md to reflect In progress / Not started states for Task 04: Complete authenticated CMS verification.
- Caretaker widget intelligence module (`lib/caretaker-intelligence.ts`) updated with recent improvements.
- Verified production build and lint/typecheck pass with latest dependencies.

## 2026-12-28
- Added the released `Warmup For Revenge [Ft.Aryanprod] AlefEP x Intruder Fusion` track using the supplied audio filename, and assigned it Butterfly's previous artwork without deleting that asset.
- Replaced Butterfly's artwork with the newly supplied original image and added a YouTube channel link with its logo to the persistent player.
- Verified asset copies by SHA-256, confirmed all three audio files are served as `audio/mpeg`, and checked selection, playback, artwork and mobile/desktop player layout.

## 2026-12-27
- Added the two supplied audio files and artwork to the local music library; the persistent player now features Tides of Raavahr as a released track and clearly distinguishes Butterfly as an exclusive unreleased demo.
- Kept the player playlist independent of Payload releases, avoided invented release metadata, and verified both tracks, controls, navigation persistence and responsive layouts in the browser.
- Configured the local Google OAuth client values in the Git-ignored `.env`; kept the callback and authorized-account restriction aligned with the implementation. Real owner and unauthorized-account sign-in tests remain pending.
- Added an accessible responsive cookie banner, persistent optional preferences, a footer settings link, and edit/withdraw controls. Audited storage and trackers; no analytics provider or marketing pixel was present, so none was added. YouTube/Instagram embeds now wait for third-party media consent, while OAuth/session cookies remain unchanged.
- Browser-tested acceptance, rejection, persistence, settings changes, withdrawal, embed blocking and essential OAuth flow; checked 320px/390px layouts, public routes, lint, typecheck and production build.
- Restored the cinematic intro with a staged reveal of the single official logo image; moved it to the persistent public shell so internal navigation does not replay it, and reduced route loading to a slim progress indicator.
- Reduced Motion's compressed module contribution by 29.2 KB (about 38%) with `LazyMotion`; constellation CSS now pauses off-screen, and the WebGL crescent is limited to visible desktop/fine-pointer use with mobile, reduced-motion and unsupported-WebGL fallbacks.
- Ran the built-in Next.js analyzer before and after the motion changes: the Three/R3F crescent remains the largest async chunk at 899.8 KB raw / 237.8 KB compressed, but is still lazy and omitted from the tested mobile/reduced-motion experience. No GSAP, Lenis, Rive or analyzer package was added.
- Verified a clean production build and all six public pages plus three case studies in the production browser (HTTP 200); checked internal navigation, the full logo asset, 390px overflow and reduced-motion behavior. A cold production FCP sample was 3.29 seconds (no comparable baseline). The remaining browser warning is React Three Fiber's upstream deprecated `THREE.Clock` usage.
- Documented a future owner-approved Shade Intelligence workflow using typed proposals, isolated previews, human approval, Payload/Git version history and rollback. At current standard `gpt-5.4-mini` rates, 200 example proposals/month cost about $2.25 in model tokens, excluding preview infrastructure.
- Provisioned local PostgreSQL 16 via Docker for development, created the Git-ignored `.env` with a generated Payload secret, and verified the Payload schema push and branded admin UI at `/admin`.
- Regenerated `src/payload-types.ts` to match the current collection/global schemas (Media drafts/`_status`, Website Settings venture/artist introductions and homepage teaser).
- Verified lint, typecheck and production build; smoke-tested all six public routes plus `/robots.txt`, `/sitemap.xml` and `/admin` locally.
- Prevented CMS-unpublished portfolio content from resurfacing via static fallback, logged configured CMS read failures, rejected partial S3 configuration and excluded localhost from production CORS/CSRF allowlists.
- Fixed music playback races and invalid seek/volume input, removed a duplicate Artist-page releases query, added case studies to the live sitemap, and aligned portfolio categories and robots exclusions.
- Verified lint, typecheck, production build, public/admin/sitemap routes and unauthenticated API denials; owner-authenticated publishing and production infrastructure remain unverified.
- Replaced Payload password login with a branded Google-only admin flow, OAuth state/PKCE checks and verified identity allowlisting for `shadeddak69@gmail.com`.
- Added hashed, revocable eight-hour admin sessions, mutation-origin checks and custom logout; local password auth and public account creation are disabled.
- Added direct `jose` dependency and documented Google OAuth credentials, consent-screen test user and callback URIs. Local OAuth client values are now configured; real owner sign-in/logout tests remain pending.

## 2026-12-24
- Implemented the Next.js App Router website with all six public routes, responsive celestial visual system, lazy dimensional crescent with WebGL/reduced-motion fallback, SEO metadata and server-rendered published-content hooks.
- Integrated Payload CMS 3.91.0 with PostgreSQL, owner-only access/authentication, secure collection/global schemas, protected uploads/documents, local storage, optional S3 adapter, migrations and branded admin graphics.
- Connected public portfolio/case studies, Artist releases/artwork/videos, editable settings, contact and résumé references to Payload's access-controlled Local API; added the non-autoplay persistent player and safe platform URL/embed handling.
- Added `CMS_SETUP.md`, environment-variable template, owner-only bootstrap script, generated Payload types/import map and schema migration commands. Local DB/content/owner inputs remain unconfigured; nothing was deployed, committed or pushed.
- Added `HOMEPAGE_WIREFRAME.md`, a desktop-first homepage content and wireframe specification with mobile behavior, asset requirements, motion guidance and reduced-motion/performance constraints.
- Set homepage content and asset verification as the next planning task; no application code or dependencies added.
- Reconciled the project identity as Dharsan “Shade” Arunkumar V P's personal portfolio and creative universe, with The Artist and The Venture worlds.
- Approved professional positioning, celestial editorial visual direction, responsive and motion principles, and the Next.js-based technical stack.
- Defined the six-route sitemap and homepage hierarchy, prioritizing professional portfolio discovery before the Artist and Venture introductions.
- Replaced the completed sitemap task with homepage wireframe and content planning; no application scaffolding or dependencies added.

## 2026-12-23
- Initialized the new Shade Studios website project documentation.
- Confirmed the old unreleased website is reference material only.
- Established the initial positioning, capabilities, visual palette, and S.H.A.D.E. method.
- Set the first task: define the website sitemap.

## 2026-12-31 � Monetization foundation
- Added consent-gated GA4 integration (requires NEXT_PUBLIC_GA_ID); added Resources, Privacy, Affiliate Disclosure and Terms routes; expanded footer and sitemap; updated domain fallback and env example; documented monetization strategy and provider setup in MONETIZATION_PLAN.md. No ad network or affiliate tracking activated.
