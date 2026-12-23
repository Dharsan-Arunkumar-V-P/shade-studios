# Next Task

**Task 04 — Configure local PostgreSQL and create the owner.**

Follow `CMS_SETUP.md` to install/start a local PostgreSQL instance, create an empty development database, copy `.env.example` to the ignored `.env`, and enter a private `DATABASE_URL`, generated `PAYLOAD_SECRET`, owner email and strong owner password.

Start the site, create the single owner account with `pnpm payload:create-owner`, then sign in at `/admin`. The script refuses missing/weak credentials and refuses to create another account. Keep all secrets local; do not commit or share them.

**Done when:** an owner can log into the local Payload admin and the admin collections load against PostgreSQL. Then test draft → publish → public read → unpublish and verify private/public media rules before adding approved site content.

Do not deploy, activate paid services or push to GitHub. Add only verified project/biography/contact details and owner-provided assets; the remaining inputs are listed in `CMS_SETUP.md` and `HOMEPAGE_WIREFRAME.md`.
