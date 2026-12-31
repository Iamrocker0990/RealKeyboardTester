// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = 'https://realkeyboardtest.com';
const rootDir = path.dirname(fileURLToPath(import.meta.url));

/** Per-route sitemap hints. Unknown routes fall back to conservative defaults. */
const sitemapMeta = {
  '/': { changefreq: 'weekly', priority: '1.0' },
  '/typing-lab/': { changefreq: 'monthly', priority: '0.8' },
  '/rollover-test/': { changefreq: 'monthly', priority: '0.8' },
  '/key-inspector/': { changefreq: 'monthly', priority: '0.7' },
  '/guides/': { changefreq: 'monthly', priority: '0.7' },
  '/faq/': { changefreq: 'monthly', priority: '0.7' },
  '/about-us/': { changefreq: 'yearly', priority: '0.5' },
  '/contact-us/': { changefreq: 'yearly', priority: '0.5' },
  '/privacy-policy/': { changefreq: 'yearly', priority: '0.3' },
  '/terms-and-conditions/': { changefreq: 'yearly', priority: '0.3' },
};

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** Use the last git change to a page's source file; fall back to file mtime. */
function lastmodFor(pathname) {
  const slug = pathname.replace(/^\/|\/$/g, '');
  const sourceFile = path.join(rootDir, 'src', 'pages', slug ? `${slug}.astro` : 'index.astro');
  if (!fs.existsSync(sourceFile)) return new Date().toISOString().slice(0, 10);

  const relative = path.relative(rootDir, sourceFile);
  try {
    const dirty = execFileSync('git', ['status', '--porcelain', '--', relative], {
      cwd: rootDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (dirty) return new Date().toISOString().slice(0, 10);

    const committed = execFileSync('git', ['log', '-1', '--format=%cs', '--', relative], {
      cwd: rootDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (committed) return committed;
  } catch {
    // Git is unavailable in this build environment.
  }

  return fs.statSync(sourceFile).mtime.toISOString().slice(0, 10);
}

/** Generates dist/sitemap.xml from the built pages so new routes are indexed automatically. */
function autoSitemap() {
  return {
    name: 'auto-sitemap',
    hooks: {
      'astro:build:done': ({ dir, pages, logger }) => {
        const seen = new Set();
        const entries = [];

        for (const { pathname } of pages) {
          const stripped = pathname.replace(/^\/+|\/+$/g, '');
          const normalized = stripped ? `/${stripped}/` : '/';
          if (normalized === '/404/' || normalized === '/500/') continue;
          const loc = `${site}${normalized}`;
          if (seen.has(loc)) continue;
          seen.add(loc);
          entries.push({
            loc,
            lastmod: lastmodFor(normalized),
            ...(sitemapMeta[normalized] ?? { changefreq: 'monthly', priority: '0.5' }),
          });
        }

        entries.sort((a, b) => {
          if (a.loc === `${site}/`) return -1;
          if (b.loc === `${site}/`) return 1;
          return a.loc.localeCompare(b.loc);
        });

        const urlXml = entries
          .map(
            (entry) =>
              `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
          )
          .join('\n');

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlXml}\n</urlset>\n`;
        fs.writeFileSync(new URL('sitemap.xml', dir), xml, 'utf8');
        logger.info(`Generated sitemap.xml with ${entries.length} URLs`);
      },
    },
  };
}

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [autoSitemap()],
  vite: {
    plugins: [tailwindcss()],
    // Keep every event-handler script as an external file so a strict
    // `script-src 'self'` CSP works without per-build inline hashes.
    build: {
      assetsInlineLimit: 0,
    },
  },
});
