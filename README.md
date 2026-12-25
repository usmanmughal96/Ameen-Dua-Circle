# AMEEN — A Dua Circle for Everyone

A calm, privacy-first dua companion. The first version is a static GitHub Pages app: no AI API, no paid service, no account, and no backend.

## What is included
- Four selectable decorative prayer-mat themes.
- Six starter themes: patience, provision, family, forgiveness, guidance, and protection.
- Curated Qur'anic dua/verse excerpts with references and English meanings.
- Name-personalized, app-composed English supplication wording shown separately from Qur’anic and hadith quotations.
- One combined start/pause control for the automated dua circle.
- Local dua history: timestamps, category, name, source reference, and dedicated wording; up to 100 entries are retained in the visitor’s browser.
- Prominent dua activity dashboard: app sessions, dua texts prepared, auto-prepared texts, and days returned (browser-local).
- Optional browser-based dua preparation mode that prepares a curated dua every 60 seconds while the page is open and visible.
- Responsive, accessible HTML/CSS/JavaScript; no build step.

## Important integrity note
AMEEN selects and displays curated dua content. Its optional automated mode prepares and displays a different dua every 60 seconds while the page is open and visible; it pauses when the page is closed. Software does not make spiritual dua, possess niyyah, or perform worship. Counters report app sessions and content prepared—not prayers performed by a computer. Users remain responsible for their own worship and supplication.

## Privacy
The current app has no server or analytics. Optional name and intention fields are not transmitted; the current version does not save their contents. Activity counters are stored locally in the visitor's browser and can be cleared by clearing site data.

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
- The minute-based helper remembers its enabled state and resumes when the page is reopened. It prepares entries while the page is running; browsers do not execute a webpage continuously after it is closed, and background tabs may be throttled.
- The counter measures dua content prepared by the app, not worship performed by software.
- Older history entries created before Arabic snapshots were saved may show an Arabic-text-unavailable note.
