# AMEEN — A Dua Circle for Everyone

A calm dua companion with a scheduled GitHub Actions preparation worker. The site remains static and account-free: no AI API, no paid service, and no personal user database.

## What is included
- Four selectable decorative prayer-mat themes.
- Six starter themes: patience, provision, family, forgiveness, guidance, and protection.
- Curated Qur'anic dua/verse excerpts with references and English meanings.
- Name-personalized, app-composed English supplication wording shown separately from Qur’anic and hadith quotations.
- One combined start/pause control for the automated dua circle.
- Local dua history: timestamps, category, name, source reference, and dedicated wording; up to 100 entries are retained in the visitor’s browser.
- Prominent dua activity dashboard: app sessions, dua texts prepared, auto-prepared texts, and days returned (browser-local).
- A GitHub Actions scheduled worker that prepares and logs one curated Qur’anic dua selection every 15 minutes, independently of whether anyone has the website open.\n- A separate optional on-device circle that prepares a dua every 60 seconds while that browser page is open.
- Responsive, accessible HTML/CSS/JavaScript; no build step.

## Important integrity note
AMEEN automates the preparation and presentation of curated dua content. A scheduled GitHub Actions worker runs independently of visitors’ devices and logs a selected Qur’anic dua entry every 15 minutes; GitHub may delay or skip scheduled runs, so this is not guaranteed continuous execution. The separate on-device circle runs only while its webpage is executing. Software does not make spiritual dua, possess niyyah, or perform worship. Logs and counters report content preparation—not prayers performed by a computer. Users remain responsible for their own worship and supplication.

## Privacy
The app has no personal account system or user database. Optional name and intention fields are not transmitted. Personal counters and history are stored locally in each visitor’s browser. The scheduled worker log is a shared repository automation record, not a record for any individual.

## Run locally
Open `index.html` in a modern browser. No dependencies or build process are required.

## Deploy with GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. The `Deploy Pages` workflow publishes the site on pushes to `main`.
4. The public URL will appear in the Pages settings after the first successful deployment.

## Content review
The starter collection uses short Qur'anic excerpts and references. Before expanding the library, verify Arabic text, diacritics, translation, and references against a trusted Qur'an edition and seek qualified scholarly review. This app is not a fatwa service.

## Roadmap
- Expand the verified dua library with source metadata and review status.
- Add a daily reflection experience without streak pressure or misleading spiritual metrics.
- Add a transparent workflow health report and bounded recovery automation.
- Consider secure accounts or email delivery only if a suitable privacy-preserving service is deliberately selected. GitHub Pages alone cannot securely store private user subscriptions or send arbitrary personalized emails.


## Recent experience updates

- The dua library now offers multiple Qur'anic supplications for each theme, rotating through the selected theme rather than repeating one line.
- Recent history displays the Arabic text, English meaning, Qur'anic reference, personal wording, and preparation time.
- The on-device minute helper remembers its enabled state and resumes when the page is reopened. A separate GitHub Actions worker now runs on a 15-minute schedule and can operate while the website is closed; GitHub schedule timing is best-effort, not guaranteed.
- The counter measures dua content prepared by the app, not worship performed by software.
- Older history entries created before Arabic snapshots were saved may show an Arabic-text-unavailable note.


## Optional owner analytics (consent-based)

The app now offers a separate, explicit analytics consent for visitors who want to share their entered display name and basic app activity with the AMEEN owner dashboard. Only opted-in visitors are recorded. The app sends visit events, selected dua categories, Qur'anic reference identifiers, and whether content was prepared by the on-device helper. Personal intention text, personal dua wording, IP addresses, and email addresses are not intentionally collected by the app analytics endpoint.

The owner dashboard is served at `/admin.html` on the Vercel deployment. The API uses the existing Neon database and requires the private `DATABASE_URL` environment variable plus an owner-only `AMEEN_ADMIN_PASSWORD` secret in Vercel. The browser app is still hosted on GitHub Pages and sends opted-in events to the Vercel API. Analytics is optional and separate from consent to local dua content preparation.

To withdraw analytics consent, clear the site's AMEEN browser storage or use the analytics opt-out controls when provided. Existing visitors are asked for the new analytics consent before any analytics events are sent.
