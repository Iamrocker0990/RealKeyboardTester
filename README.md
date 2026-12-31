# Real Keyboard Tester

Static Astro 7 site for testing keyboards in the browser: key tester, NKRO/rollover matrix, keycode inspector, typing speed and switch sound lab, plus guides and FAQ.

## Commands

Run from this directory:

```sh
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # production build to dist/
npm run preview  # preview the production build
```

Requires Node `>=22.12.0` (see `.node-version`).

## Project layout

- `src/pages/` — routes (`/`, `/typing-lab/`, `/rollover-test/`, `/key-inspector/`, `/guides/`, `/faq/`, legal pages, `404`, `500`)
- `src/components/` — layout and interactive components (`KeyboardTester`, `HeroKeyboard`, `Header`, `Footer`, etc.)
- `src/layouts/Layout.astro` — shared HTML shell, metadata, JSON-LD, theme/language boot
- `src/scripts/` — keyboard layouts, sound engine and Cherry MX timing tables, i18n, icons, theme
- `src/styles/global.css` — Tailwind 4 entry and shared styles
- `public/` — static assets (`_headers` CSP/security headers, favicons, sound files, `theme-init.js`)
- `sounds/` — Mechvibes switch pack configs (source metadata for the timing tables; runtime audio lives in `public/sounds/`)
- `scripts/check-i18n-coverage.mjs` — runtime translation coverage audit (run after `npm run build`)

## Deployment

Deployed as a static site on Cloudflare Pages (`npm run build`, output `dist/`). See `DEPLOY.md` for the full runbook.
