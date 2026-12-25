# AMEEN — A Dua Circle for Everyone

A calm, privacy-first dua companion. The first version is a static GitHub Pages app: no AI API, no paid service, no account, and no backend.

## What is included
- Four selectable decorative prayer-mat themes.
- Six starter themes: patience, provision, family, forgiveness, guidance, and protection.
- Curated Qur'anic dua/verse excerpts with references and English meanings.
- Local-only activity counters using browser storage.
- Responsive, accessible HTML/CSS/JavaScript; no build step.

## Important integrity note
AMEEN selects and displays dua content. Software does not make spiritual dua, possess niyyah, or perform worship. Counters therefore report app sessions and texts prepared—not prayers performed by a computer. Users remain responsible for their own worship and supplication.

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
