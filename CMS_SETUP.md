# Payload CMS — Local Setup & Operations

**Status:** Payload is integrated with the local development database and Google OAuth client configured in the ignored local environment file. The owner has not completed a Google sign-in; no production database, cloud bucket, paid service or deployment has been created. **Current priority is Task 04 — authenticated CMS verification** (`NEXT_TASK.md`): the owner must sign in at `/admin/login`, verify the dashboard, and complete the end-to-end content publishing/access checks.

## Architecture

- Payload CMS **3.91.0** is integrated into the existing Next.js App Router application at `/admin`; it is not a second app.
- The built-in Payload admin retains its dashboard, forms and navigation. The password login is replaced by an allowlisted Google OIDC screen; the dashboard uses revocable server-side sessions and branded Shade Studios visuals.
- The Next.js `withPayload` plugin enables Payload/Drizzle compatibility. Website routes live in `src/app/(frontend)` and Payload UI/API routes are isolated in `src/app/(payload)` so each can use its own root layout.
- PostgreSQL uses `@payloadcms/db-postgres`. Local API reads run server-side in React Server Components with access control enabled (`overrideAccess: false`). Public case studies and portfolio filters always use `src/data/projects.ts`; existing copy, project details and local assets remain the source of truth even when the CMS database is empty or unavailable.
- Payload's REST API is mounted at `/api`; each collection/global access policy still applies. Drafts are owner-only. The GraphQL/playground UI is not routed. Payload's local login strategy is disabled; only the authorized, verified Google identity can establish an owner session.
- Payload manages Website Settings, Artist releases/artwork/videos, Media and Documents. Public reads are limited to published and explicitly public records. Content mutations invalidate public routes through Payload hooks. The legacy Portfolio collection and its records are retained, hidden from navigation and read-only; public routes no longer depend on it.
- Media Library image records may optionally replace an existing portfolio image. Use the exact key shown in the admin dashboard's Website Inventory (omit the leading slash), then publish the media and mark it public. Unmatched or private replacement media never changes the public site. Website Inventory is a static dashboard component, not another collection.
- Media and documents use Payload's local upload storage in development under `storage/media/` and `storage/private-documents/`; `storage/` is Git-ignored. Media are private by default and must be explicitly marked public. Documents require both `_status: published` and `publicDownload: true` for public file reads.
- The optional Payload S3 adapter is installed and activated only when all S3 bucket/key variables are supplied. It preserves Payload's access-controlled file proxy by default. Cloudflare R2 can be considered through its S3-compatible endpoint later; no bucket or credentials are configured.

## Compatibility and versions

- Verified local runtime: Node.js 22.12.0, npm 10.9.0, Corepack 0.29.4. The bundled Corepack signature key was stale; this project uses pnpm 10.34.10 via a current Corepack invocation.
- Payload CLI scripts use `@swc-node/register` (`--use-swc`) because the default tsx loader hit an Undici `CacheStorage` constructor error in this Node 22.12 environment. Type generation and Admin import-map generation were verified with the SWC path.
- The current Payload release line requires a newer Node patch than the installed 22.12.0. Payload 3.91.0 supports Node `>=20.18.1`, React 19.2 and Next 16.3.3+, so it is pinned with the existing Next.js 16.5.3 stack.
- Local PostgreSQL 16 is running in Docker as `shade-studios-postgres` on `127.0.0.1:5432`; the Payload schema has been pushed. Google OAuth is configured locally, but an interactive owner sign-in has not been completed.

## Environment configuration

Copy `.env.example` to `.env` in the repository root. `.env` is ignored by Git. Set the values locally; do not paste secrets into source, documentation, chat, browser code or any `NEXT_PUBLIC_*` variable.

- `NEXT_PUBLIC_SITE_URL` — local origin such as `http://localhost:3000`; production canonical origin is `https://www.shadestudios.app`.
- `DATABASE_URL` — PostgreSQL connection URL for a database you control.
- `PAYLOAD_SECRET` — unique, high-entropy Payload encryption/session secret. Generate it locally, for example with `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`; paste the output directly into `.env` and keep it private.
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` — OAuth 2.0 Web application credentials from a Google Cloud project. Keep the secret in `.env`; never put it in a `NEXT_PUBLIC_*` variable.
- `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` — optional production S3/R2 settings. Leave these unset for local filesystem media storage.

Use the exact variable names in `.env.example`. In the Google Cloud OAuth client, add the redirect URI `http://localhost:3000/api/auth/google/callback` for local development and `https://www.shadestudios.app/api/auth/google/callback` for production. Configure the OAuth consent screen and add `shadeddak69@gmail.com` as a test user while the app is in testing mode. Restart the dev server after changing environment settings.

## Start the local CMS

1. Use the existing local PostgreSQL instance (or another database you control) and configure `NEXT_PUBLIC_SITE_URL=http://localhost:3000`, `DATABASE_URL` and a locally generated `PAYLOAD_SECRET` in `.env`.
2. For a new environment, configure a Google OAuth 2.0 Web application client. Add `http://localhost:3000/api/auth/google/callback` as an authorized redirect URI and put its client ID and secret in `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. The existing local environment already has a client configured.
3. From the repository root, install dependencies using the pinned package manager: `npx --yes corepack@latest pnpm@10 install`.
4. Start the Next.js development server with `npx --yes corepack@latest pnpm@10 dev`. Open `http://localhost:3000/admin`. In development, Payload's Postgres adapter can push the schema to the development database. Do not mix development schema-push mode with production migrations on the same database.
5. Choose **Continue with Google** and sign in as `shadeddak69@gmail.com`. The first successful, verified sign-in provisions the sole owner account. Every other Google identity is rejected, and no email/password login or public registration is available.
6. The owner can manage Website Settings, Music, Artwork, Videos, Documents and Media Library. Use Website Inventory to see public routes and project image replacement keys. The code-owned case studies are not CRUD records. Payload provides search, filters, media previews, draft/publish controls and ordering UI. Use the custom **Sign out** action to revoke the server-side session.

No owner account or password is pre-created. The first verified authorized Google sign-in provisions the owner record with no local password. The local OAuth redirect has been checked, but the dashboard session still needs to be verified by completing sign-in as the authorized owner.

## Content and access model

| Payload collection/global | Admin group | Public behavior |
| --- | --- | --- |
| `users` | hidden, owner account | Created only by the verified Google callback for `shadeddak69@gmail.com`; local password auth, public creation, deletion and public reads are disabled. |
| `admin-sessions` | hidden, internal | Opaque session token hashes, owner relationship and expiry; all collection API access is denied. |
| `portfolio` | Hidden legacy data | Existing records are retained; public project pages use code-owned data. Collection writes are disabled. |
| `music` | The Artist | Only published, non-archived releases; no autoplay; local audio is playable only if its Media file is public. |
| `artwork` | The Artist | Only published, non-archived works; Instagram URLs are validated; optional official embed plus uploaded-art fallback. |
| `videos` | The Artist | Only published, non-archived records; YouTube host and 11-character video ID are validated; embeds use youtube-nocookie and load on disclosure, never autoplay. |
| `documents` | Media & Documents | PDF-only uploads; public file access requires published + explicit `publicDownload`. Private docs stay behind Payload file access control. |
| `media` | Media & Documents | MIME allowlist, 20 MiB/file and 25 MiB/request caps, generated safe filenames, image derivatives; public reads require `isPublic`. Optional unique asset keys allow replacing existing portfolio images. |
| `website-settings` | Site Settings | Public copy, contact/social links, capabilities and global SEO only; updates and version history owner-only. Never put secrets here. |

The Artist collections provide published releases, artwork and video embeds; the existing code-owned artwork and featured-video fallbacks remain visible until approved CMS entries are published. Website Settings provides editable page headings and introductions without changing the editorial layout. Project descriptions, roles, results, links and portfolio filters remain in `src/data/projects.ts`.

The S3 storage adapter keeps Payload's access checks enabled and stores files outside the source repository. Do not set a public ACL or `disablePayloadAccessControl` for private documents. Public media still require the `isPublic` field; any external bucket, public domain, CORS or signed-download policy must be deliberately configured and reviewed before activation.

## Migration workflow

- Development may use adapter schema push against a disposable local database.
- `src/migrations/20261227_113638_initial_payload_schema.ts` is a baseline for a newly provisioned empty database. The existing local database was created with development schema push; do not apply this baseline to it or to any database that already contains Payload tables.
- When schema/content work is ready for deployment, generate and review a migration using `npx --yes corepack@latest pnpm@10 payload migrate:create`, then run `npx --yes corepack@latest pnpm@10 payload migrate` against the target database before deploying.
- Never use `migrate:fresh` against a database containing data. Do not run local push and migration workflows interchangeably on the same database.
- Migration rollback drops tables and data created by that migration. Back up the target database and its uploaded files before any rollback.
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

- Local PostgreSQL and the private `.env` are configured, and `/admin` redirects unauthenticated visitors to the custom login. The owner account has not been created, so authenticated admin workflows, publishing and logout remain untested.
- The current public config contains a WhatsApp number and social URLs in `src/data/site.ts`; verify owner approval before launch. No email, résumé PDF, profile image, music releases or audio files have been added to Payload. Add only approved values and assets.
- The local Google OAuth client is configured and the redirect to Google's sign-in page was verified. The owner must complete the interactive sign-in before authorized access, rejected-account behavior, dashboard editing, publishing, logout and post-restart sessions can be tested end-to-end.
- Optional S3/R2 requires a bucket/endpoint and credentials supplied by the owner. It remains disabled by default.
- Google-only authentication is implemented but must be integration-tested with real credentials, including authorized and unauthorized identity attempts, dashboard access, logout/revocation, file access and publish/unpublish behavior before production deployment.
- No production database or storage service has been created; no hosted infrastructure or subscription has been activated; nothing has been deployed, committed or pushed.
