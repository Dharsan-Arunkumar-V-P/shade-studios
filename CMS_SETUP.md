# Payload CMS — Local Setup & Operations

**Status:** Payload is integrated in this repository. Admin login and persisted content require a PostgreSQL database and local environment variables; no database, owner account, cloud bucket, paid service or deployment has been created by this project setup.

## Architecture

- Payload CMS **3.91.0** is integrated into the existing Next.js App Router application at `/admin`; it is not a second app.
- The built-in Payload admin retains its dashboard, forms and navigation. The login/sidebar graphics and restrained dark/champagne theme are branded for Shade Studios; no admin functionality is replaced.
- The Next.js `withPayload` plugin enables Payload/Drizzle compatibility. Website routes live in `src/app/(frontend)` and Payload UI/API routes are isolated in `src/app/(payload)` so each can use its own root layout.
- PostgreSQL uses `@payloadcms/db-postgres`. Local API reads run server-side in React Server Components with access control enabled (`overrideAccess: false`). Public data loaders return no CMS content when the local database is not configured, leaving the public editorial shell usable.
- Payload's REST API is mounted at `/api`; each collection/global access policy still applies. Drafts are owner-only. The GraphQL/playground UI is not routed.
- The public pages read published Portfolio, Music, Artwork, Videos, Website Settings and explicitly public Documents through Payload Local API. Write/update/delete operations are owner-only. Content mutations invalidate the public route cache through Payload hooks.
- Media and documents use Payload's local upload storage in development under `storage/media/` and `storage/private-documents/`; `storage/` is Git-ignored. Media are private by default and must be explicitly marked public. Documents require both `_status: published` and `publicDownload: true` for public file reads.
- The optional Payload S3 adapter is installed and activated only when all S3 bucket/key variables are supplied. It preserves Payload's access-controlled file proxy by default. Cloudflare R2 can be considered through its S3-compatible endpoint later; no bucket or credentials are configured.

## Compatibility and versions

- Verified local runtime: Node.js 22.12.0, npm 10.9.0, Corepack 0.29.4. The bundled Corepack signature key was stale; this project uses pnpm 10.34.10 via a current Corepack invocation.
- Payload CLI scripts use `@swc-node/register` (`--use-swc`) because the default tsx loader hit an Undici `CacheStorage` constructor error in this Node 22.12 environment. Type generation and Admin import-map generation were verified with the SWC path.
- The current Payload release line requires a newer Node patch than the installed 22.12.0. Payload 3.91.0 supports Node `>=20.18.1`, React 19.2 and Next 16.3.3+, so it is pinned with the existing Next.js 16.5.3 stack.
- PostgreSQL client tools/service were not found during local inspection. The local CMS cannot authenticate or persist content until PostgreSQL is installed/running and `DATABASE_URL` is configured.

## Environment configuration

Copy `.env.example` to `.env` in the repository root. `.env` is ignored by Git. Set the values locally; do not paste secrets into source, documentation, chat, browser code or any `NEXT_PUBLIC_*` variable.

- `NEXT_PUBLIC_SITE_URL` — local origin such as `http://localhost:3000`; production canonical origin is `https://shadestudios.me`.
- `DATABASE_URL` — PostgreSQL connection URL for a database you control.
- `PAYLOAD_SECRET` — unique, high-entropy Payload encryption/session secret. Generate it locally, for example with `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`; paste the output directly into `.env` and keep it private.
- `OWNER_EMAIL` and `OWNER_PASSWORD` — used only once by the local owner-bootstrap script; choose a unique, strong password of at least 14 characters. Do not commit `.env`.
- `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` — optional production S3/R2 settings. Leave these unset for local filesystem media storage.

Use the exact variable names in `.env.example`. Restart the dev server after changing environment settings.

## Start the local CMS

1. Install PostgreSQL locally (or use an already-controlled local PostgreSQL instance). Create an empty database and a database user restricted to that database. No hosted account is necessary for local development.
2. Set `NEXT_PUBLIC_SITE_URL`, `DATABASE_URL`, and a locally generated `PAYLOAD_SECRET` in `.env`.
3. From the repository root, install dependencies using the pinned package manager: `npx --yes corepack@latest pnpm@10 install`.
4. Start the Next.js development server with `npx --yes corepack@latest pnpm@10 dev`. Open `http://localhost:3000/admin`. In development, Payload's Postgres adapter can push the schema to the empty development database. Do not mix development schema-push mode with production migrations on the same database.
5. In a separate terminal, set `OWNER_EMAIL` and `OWNER_PASSWORD` temporarily in the local process environment (or `.env`) and run `npx --yes corepack@latest pnpm@10 payload:create-owner`. The script refuses to run when the inputs are missing/weak or any account already exists, prints no credentials and creates only the owner. Never expose `/admin/create-first-user` as a registration route; it redirects to login.
6. Sign in at `/admin/login`. The owner can manage Portfolio, Music, Artwork, Videos, Documents, Media Library and Website Settings. Payload provides the Dashboard and its built-in search, filters, media previews, draft/publish controls and ordering UI.

No owner account or default password is included. If the owner password is lost, use Payload's authenticated reset process or a secure, reviewed database/maintenance procedure; do not create a public registration route.

## Content and access model

| Payload collection/global | Admin group | Public behavior |
| --- | --- | --- |
| `users` | hidden, owner account | Login only; account creation, deletion and public reads denied; only an owner may access admin. |
| `portfolio` | The Venture | Only published, non-archived projects; CRUD and version history owner-only. |
| `music` | The Artist | Only published, non-archived releases; no autoplay; local audio is playable only if its Media file is public. |
| `artwork` | The Artist | Only published, non-archived works; Instagram URLs are validated; optional official embed plus uploaded-art fallback. |
| `videos` | The Artist | Only published, non-archived records; YouTube host and 11-character video ID are validated; embeds use youtube-nocookie and load on disclosure, never autoplay. |
| `documents` | Publishing | PDF-only uploads; public file access requires published + current/selected + explicit `publicDownload`. Private docs stay behind Payload file access control. |
| `media` | Publishing | MIME allowlist, 20 MiB/file and 25 MiB/request caps, generated safe filenames, image derivatives; public reads require `isPublic`. |
| `website-settings` | Publishing | Public read contains presentation/contact data only; updates and version history owner-only. Never put secrets here. |

Portfolio categories include Product/UI/UX Design, Branding, Graphic Design, Creative Strategy, Creative Technology, Campaigns, Editorial, Rotaract Creative Work, Development and Experiments. Unverified projects, roles, results, metrics, music, links and media are not seeded.

The S3 storage adapter keeps Payload's access checks enabled and stores files outside the source repository. Do not set a public ACL or `disablePayloadAccessControl` for private documents. Public media still require the `isPublic` field; any external bucket, public domain, CORS or signed-download policy must be deliberately configured and reviewed before activation.

## Migration workflow

- Development may use adapter schema push against a disposable local database.
- When schema/content work is ready for deployment, generate and review a migration using `npx --yes corepack@latest pnpm@10 payload migrate:create`, then run `npx --yes corepack@latest pnpm@10 payload migrate` against the target database before deploying.
- Never use `migrate:fresh` against a database containing data. Do not run local push and migration workflows interchangeably on the same database.
- Generate typed CMS interfaces with `npx --yes corepack@latest pnpm@10 payload:types`; regenerate custom admin component mappings with `npx --yes corepack@latest pnpm@10 payload:importmap`.

## Backups and restore

- Back up PostgreSQL regularly with `pg_dump` and verify a restore into a separate database with `pg_restore`; store dumps encrypted and outside the repository.
- Back up `storage/media/` and `storage/private-documents/` together with database metadata when using local uploads. A database-only backup does not contain file bytes.
- For S3/R2, configure bucket lifecycle/versioning and an independent backup/export plan. Store access credentials outside Git.
- Test restore of both database and referenced files before relying on the CMS for production content.

## Production and costs

- Payload, Next.js and PostgreSQL software are open source/free; a self-hosted local database and local disk add no service subscription cost.
- Production still needs a persistent PostgreSQL service and persistent/object media storage. Vercel's serverless filesystem is not a persistent upload store, and server-side upload request limits are lower than the local 20 MiB cap; configure object storage/client uploads and storage CORS only after a real deployment plan is selected.
- S3-compatible services (including Cloudflare R2) charge according to current storage, operation and egress rules. Free allowances, Vercel plan limits, regional availability, bandwidth and database sleeping/size limits change over time. Verify current provider pricing and retention limits before opening an account; no infrastructure has been activated or purchased.
- A genuinely ₹0 production setup cannot be guaranteed: free database, hosting and object-storage tiers have limits and can change. Monitor usage, keep independent backups and avoid publishing private files through a public bucket URL.

## Current limitations / owner inputs

- PostgreSQL is not installed or running in the inspected environment; `/admin` cannot be fully exercised until `DATABASE_URL` points to a reachable database and a local Payload secret is set.
- No actual email, WhatsApp number, social URLs, résumé PDF, profile image, portfolio media, releases or audio files were provided. Add approved values using Website Settings and Payload collections; do not invent them.
- Optional S3/R2 requires a bucket/endpoint and credentials supplied by the owner. It remains disabled by default.
- Authentication/configuration is implemented but must be integration-tested with a live database, including owner login, lockout, file access and publish/unpublish behavior before production deployment.
- No account has been created; no service account, infrastructure or subscription has been activated; nothing has been deployed, committed or pushed.
