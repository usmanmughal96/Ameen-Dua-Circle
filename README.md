# AMEEN — A Dua Circle for Everyone

A calm, privacy-conscious dua companion with a scheduled GitHub Actions content-preparation worker. Source code and CI/CD are managed in this GitHub repository. The live site and private API are deployed to Cloudflare Pages; opted-in records are stored in Cloudflare D1 (free tiers available).

## What is included
- Four selectable decorative prayer-mat themes.
- Six starter themes: patience, provision, family, forgiveness, guidance, and protection.
- Curated Qur'anic dua/verse excerpts with references and English meanings.
- Name-personalized, app-composed English supplication wording shown separately from Qur’anic and hadith quotations.
- One combined start/pause control for the automated dua circle.
- Local dua history and counters retained in each visitor’s browser.
- One required, combined consent during onboarding. It clearly covers dua-content preparation and the private owner dashboard receiving the entered name and basic activity (visits, category and Qur’anic reference). Personal dua/intention text is never sent.
- Private owner dashboard at `/admin-private.html`; names and individual activity are served only after the owner password is verified by the server.
- Public aggregate dashboard at `/admin.html`; it shows totals only, never names or individual records.
- Cloudflare D1 database schema and Pages Functions API under version control.
- GitHub Actions CI/CD deploys the app and API to Cloudflare Pages and applies database migrations.

## Important integrity note
AMEEN automates the preparation and presentation of curated dua content. A scheduled GitHub Actions worker runs independently of visitors’ devices and logs a selected Qur’anic dua entry every 15 minutes; GitHub may delay or skip scheduled runs, so this is not guaranteed continuous execution. The separate on-device circle runs only while its webpage is executing. Software does not make spiritual dua, possess niyyah, or perform worship. Logs and counters report content preparation—not prayers performed by a computer.

## Privacy and data handling
- The visitor must enter a name and accept the single onboarding consent before the app records remote analytics.
- The private D1 database stores the entered name, a random browser client ID, consent version/time, visit count, selected category, Qur’anic reference, event type, automation flag and timestamps.
- Personal intention text, personalized wording, IP addresses and email addresses are not intentionally collected by the analytics endpoint.
- Names and individual activity are not stored in this public Git repository or GitHub Actions logs.
- `admin-private.html` calls a server-side endpoint that requires the private `AMEEN_ADMIN_PASSWORD`; the password is never embedded in the page.
- Clearing the browser’s AMEEN consent prevents future events from that browser. Previously submitted records remain until the owner deletes them from the database.
- The public aggregate dashboard contains counts only.
- Do not add database credentials, API tokens or admin passwords to repository files. Store them only as GitHub Actions secrets / Cloudflare secrets.

## One-time Cloudflare setup
1. Create a free Cloudflare account.
2. Create a Cloudflare API token with permissions to manage Cloudflare Pages and D1 for this account. The workflow provisions the D1 database automatically.
3. In GitHub repository **Settings → Secrets and variables → Actions**, add:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
   - `AMEEN_ADMIN_PASSWORD` (choose a strong, unique password; never commit it)
4. Run the **Deploy AMEEN to Cloudflare Pages** workflow from the Actions tab, or push to `main`.
5. The workflow creates the Pages project and D1 database if needed, applies the D1 schema, sets the admin password as a Cloudflare Pages secret, and deploys the site.
6. Open the deployment URL shown in the successful workflow / Cloudflare Pages dashboard. The private owner dashboard is at `/admin-private.html`.

Cloudflare account setup and the initial D1 database creation are one-time external prerequisites; after those are complete, code changes and deployments are driven from GitHub Actions. No Vercel or Neon dependency is used by the new architecture.

## Run locally
The static interface can be opened locally, but remote private analytics require the Cloudflare Pages Functions runtime and a configured D1 binding. Use Wrangler locally after completing the Cloudflare setup.

## Content review
The starter collection uses short Qur'anic excerpts and references. Verify Arabic text, diacritics, translation and references against a trusted Qur'an edition and seek qualified scholarly review. This app is not a fatwa service.


Social sharing: the Cloudflare Pages build generates a validated 1200×630 PNG at `/ameen-social-card.png` from `social-preview.svg`; Open Graph and Twitter metadata point to that PNG. The service worker uses a versioned cache and network-first navigation so updated share metadata is not trapped behind an old HTML cache.
