# Deploy runbook

Static Astro site. There is no backend, no database, and no server runtime.

## Hosting target

Cloudflare Pages, connected to `github.com/Iamrocker0990/RealKeyboardTester`.

> The GitHub repository holds the site **at its root** (`src/`, `public/`, `astro.config.mjs`).
> The local `blue-belt/` folder is that repository's checkout. Do not set a subdirectory.

| Setting | Value |
| --- | --- |
| Production branch | `master` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(leave empty)* |
| Node version | from `.node-version` (`22.12.0`) |

Every push to `master` triggers a production deploy. There is no CI and no test suite;
`npm run build` is the only verification step, so run it locally before pushing.

## First deploy

1. Push the site repo: `cd blue-belt && git push origin master`.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository and branch `master`, apply the settings above, save and deploy.
4. Confirm `https://<project>.pages.dev/` renders the keyboard tester.
5. Add the custom domain `realkeyboardtest.com` and `www.realkeyboardtest.com`.
6. Create the DNS records Cloudflare asks for. If the registrar is not Cloudflare,
   move the nameservers to Cloudflare first.
7. Set the `www` → apex redirect (Cloudflare Redirect Rules) once both resolve.

## Post-deploy checklist

- `https://realkeyboardtest.com/` — 200, tester works, no console errors.
- `/faq/`, `/guides/`, `/rollover-test/`, `/typing-lab/`, `/key-inspector/` — 200.
- `/this-page-does-not-exist` — serves the branded 404 and returns 404.
- `/sitemap.xml` — lists 10 URLs, all absolute `https://realkeyboardtest.com/...`.
- `/robots.txt` — allows crawling and points at the sitemap.
- Response headers include `X-Content-Type-Options` and immutable caching on `/_astro/*`.
- Add the domain to Google Search Console and Bing Webmaster Tools, then submit `/sitemap.xml`.
- Check the site on a phone: the tester shows the "physical keyboard" notice.

## Rollback

Cloudflare Pages keeps every deployment. Use **Deployments → … → Rollback** to return to a
previous build. No database or migration steps are involved.

## Two-repo warning

The workspace root is a *different* git repository that records `blue-belt/` as a gitlink and
shares the same `origin` URL. Never run `git push` from the workspace root — it would overwrite
the deployed site history. Commit and push from `blue-belt/` only.
