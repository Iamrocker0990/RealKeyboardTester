# Deploy runbook

Static Astro site. There is no backend, no database, and no server runtime.

## Hosting target

Cloudflare Workers (Workers Static Assets), source at `github.com/Iamrocker0990/RealKeyboardTester`.

> The GitHub repository holds the site **at its root** (`src/`, `public/`, `astro.config.mjs`).
> The local `blue-belt/` folder is that repository's checkout. Do not set a subdirectory.

Worker config lives in `wrangler.jsonc`:

| Setting | Value |
| --- | --- |
| Worker name | `realkeyboardtest` |
| Asset directory | `./dist` |
| HTML handling | `auto-trailing-slash` |
| 404 handling | `404-page` (serves `dist/404.html` with status 404) |
| Node version | from `.node-version` (`22.12.0`) |

`public/_headers` is copied to `dist/_headers` and applied by Workers Static Assets
(security headers, CSP, and immutable caching on `/_astro/*`). CSP allows the GTM/GA
script, image, connection, and frame origins.

## Deploy

```sh
npm install
npx wrangler login      # one-time; or set CLOUDFLARE_API_TOKEN
npm run deploy          # runs `astro build` then `wrangler deploy`
```

`npm run deploy` uploads `dist/` to the `realkeyboardtest` Worker and prints the
`https://realkeyboardtest.<account>.workers.dev/` URL. Wrangler creates the Worker on
first deploy if it does not exist.

For CI, provide `CLOUDFLARE_API_TOKEN` (Workers Scripts:Edit) and `CLOUDFLARE_ACCOUNT_ID`
as environment variables and run `npm run deploy`.

## Custom domain

1. Deploy once and confirm the `workers.dev` URL works.
2. Cloudflare dashboard → Workers & Pages → `realkeyboardtest` → Settings → Domains & Routes.
3. Add custom domains `realkeyboardtest.com` and `www.realkeyboardtest.com`.
4. If the registrar is not Cloudflare, move the nameservers to Cloudflare first.
5. Set the `www` → apex redirect (Cloudflare Redirect Rules) once both resolve.

## Post-deploy checklist

- `https://realkeyboardtest.com/` — 200, tester works, no console errors.
- `/faq/`, `/guides/`, `/rollover-test/`, `/typing-lab/`, `/key-inspector/` — 200.
- `/this-page-does-not-exist` — serves the branded 404 and returns 404.
- `/sitemap.xml` — lists 10 URLs, all absolute `https://realkeyboardtest.com/...`.
- `/robots.txt` — allows crawling and points at the sitemap.
- Response headers include `X-Content-Type-Options` and immutable caching on `/_astro/*`.
- Google Tag Manager `GTM-NQZF22BC` loads (`/gtm-init.js` + `gtm.js`) with no CSP violations.
- Add the domain to Google Search Console and Bing Webmaster Tools, then submit `/sitemap.xml`.
- Check the site on a phone: the tester shows the "physical keyboard" notice.

## Rollback

Cloudflare dashboard → Workers & Pages → `realkeyboardtest` → Deployments → … → Rollback.
No database or migration steps are involved.

## Two-repo warning

The workspace root is a *different* git repository that records `blue-belt/` as a gitlink and
shares the same `origin` URL. Never run `git push` from the workspace root — it would overwrite
the deployed site history. Commit and push from `blue-belt/` only.
