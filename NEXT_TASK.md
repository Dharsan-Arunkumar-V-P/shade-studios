# Next Task

Status: Infrastructure handover and documentation synchronization are in progress. Task 04 code is complete (dashboard, branding, Google-only login, local OAuth config); interactive owner Google sign-in and end-to-end verification are pending.

**Task 04 — Complete authenticated CMS verification.**

The owner-facing Website Studio dashboard, page-oriented Website Settings tabs, complete-lockup Shade Studios branding, Poppins admin typography, branded Google-only login, and local OAuth configuration are implemented. The supplied original PNG variants are preserved at `public/brand/ss_logo.png` and `public/brand/ss_logo_transparent.png`; the transparent variant supplies the shared display logo, while the black-background original is retained for full-bleed black use. Keep OAuth secrets in the ignored `.env`; never print or commit them. The local callback is `http://localhost:3000/api/auth/google/callback`. If Google OAuth is still in testing mode, the owner must be listed as a consent-screen test user.

The admin login typography and complete logo have been checked at desktop, 390px and 320px widths without horizontal overflow. The protected `/admin` route redirects to login; authenticated sidebar/dashboard visuals and content management still need the owner’s Google sign-in for end-to-end verification.

Sign in at `/admin/login` with the authorized owner Google account. The first verified sign-in provisions the sole owner; all other Google accounts and Payload password login are rejected. Verify dashboard navigation, logout/session revocation, and that Website Settings, media, documents, music, artwork and videos can be edited and published as expected.

**Done when:** verify authorized and unauthorized sign-in, admin dashboard access, logout/session revocation, draft → publish → public read → unpublish, résumé publication/download, media replacement, and private/public access rules.

Do not deploy or activate paid services until the owner approves it. Production still needs a persistent database and durable media storage. Add only verified project/biography/contact details and owner-provided assets; remaining inputs are listed in `CMS_SETUP.md`, `HOMEPAGE_WIREFRAME.md`, and `ASSET_MAPPING_REPORT.md`.

## Music-player milestone completed
- The persistent player contains three local tracks: `TIDES OF RAAVAHR` (featured, Released), `BUTTERFLY — SIDES OF ME` (Unreleased Demo, marked `EXCLUSIVE DEMO`), and `Warmup For Revenge [Ft.Aryanprod] AlefEP x Intruder Fusion` (Released).
- The playlist is maintained in `src/data/music.ts`; audio and artwork live under `public/music/`. Butterfly now uses the newly supplied profile image; its former artwork is preserved for Warmup. The player links to the existing Shade Studios YouTube channel.
- No album details, release dates or credits are inferred. Playback, switching, seek/volume, client-side navigation persistence, artwork loading and responsive layouts were browser-checked. Do not add more tracks until requested.

## Cookie-consent milestone completed
- The public site shows the requested “SWEET LITTLE COOKIES, NO STRINGS ATTACHED.” notice with `GOT IT` and `NO THANKS`. Preferences persist in local storage and can be changed or withdrawn from the footer’s `COOKIE SETTINGS` link.
- `GOT IT` grants analytics consent only; `NO THANKS` rejects analytics and marketing. No analytics or marketing provider is installed; `useCookiePreferences` is the consent-gated integration point for any future provider. YouTube/Instagram embeds are held back until third-party media/marketing consent is enabled.
- Essential Google OAuth and owner-session cookies remain server-side, HttpOnly and independent of the optional preference.

## Motion milestone completed
- The public loader now reveals the original complete logo lockup in stages and exits once per frontend layout; internal route fallbacks use only a slim progress line. Reduced-motion users get the static mark and quick exit.
- Existing Motion uses `LazyMotion`; the constellation pauses off-screen, and Three.js is limited to larger fine-pointer displays while in view. The 390px and reduced-motion fallbacks were browser-checked.
- Next.js's built-in analyzer found a 237.8 KB compressed Three/R3F chunk and a 29.2 KB compressed reduction in Motion modules. The Three/R3F chunk stays lazy; do not add GSAP, Lenis, Rive or another graphics dependency without a demonstrated feature need.

## Future, not implemented: Shade Intelligence
- Keep AI proposals behind the owner session and server-side provider credentials. Return typed allowlisted content changes; route code changes through isolated previews and GitHub PRs, with before/after review and explicit approval. Never execute unrestricted generated code against production.
- Indicative model-only cost: about $2.25/month for 200 proposals at 6,000 input and 1,500 output tokens each using standard `gpt-5.4-mini` pricing checked 2026-12-27. Provider billing/key, secure secret storage, audit/version history and isolated preview infrastructure are prerequisites; see `PROJECT_STATUS.md` for the cost calculation and safeguards.

## Monetization follow-up
- Configure GA4: create the web data stream for https://www.shadestudios.app, add NEXT_PUBLIC_GA_ID in Vercel Production, redeploy, and verify Realtime page views after analytics opt-in and no collection after opt-out.
- Build original case studies, design breakdowns, tutorials and tool comparisons before applying for AdSense. Approval is not guaranteed.
- Apply for relevant affiliate programmes; add only approved referral URLs with clear per-link disclosures. See MONETIZATION_PLAN.md for the full strategy and no-cost guardrails.
