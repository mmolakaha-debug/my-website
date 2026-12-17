# DexTer Personal Website

A lightweight bilingual personal website for Mohammad (DexTer), built with plain HTML, CSS, and JavaScript.

## Run locally
Open `index.html` in a modern browser. No installation, build step, server, API key, or backend is required.

## Customize
Open `script.js` and edit the `SITE_CONFIG` object:
- `xUrl`: your X profile URL
- `githubUrl`: your GitHub profile URL

Telegram and Instagram are already configured:
- https://t.me/oveax
- https://www.instagram.com/id3xterr/

You can also edit text in the `translations` object.

## Publish with GitHub Pages
1. Create a GitHub repository (for example, `dexter-website`).
2. Upload all four project files to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. GitHub Pages will provide the public website URL.

## Notes
- The site uses Google Fonts when available and falls back to system fonts if offline.
- No paid services, APIs, external JavaScript libraries, or build tools are used.
- Liquid-glass styling and animations are implemented in CSS.
- Animations respect the visitor's reduced-motion accessibility setting.
