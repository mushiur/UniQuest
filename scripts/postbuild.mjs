// Runs after `ng build` (see the "build" script in package.json):
// 1. writes sitemap.xml listing every prerendered page, so it always matches the routes;
// 2. copies the browser-rendered shell to 404.html, which Vercel serves (with status 404) for unknown addresses.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE_URL = 'https://uniquestbd.com';
const dist = 'dist/uniquest-website';
const browser = join(dist, 'browser');

const { routes } = JSON.parse(readFileSync(join(dist, 'prerendered-routes.json'), 'utf8'));
const today = new Date().toISOString().slice(0, 10);

const priority = (path) => (path === '/' ? '1.0' : path.startsWith('/services/') ? '0.9' : '0.7');

const urls = Object.keys(routes)
  .sort((a, b) => priority(b) - priority(a) || a.localeCompare(b))
  .map(
    (path) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority(path)}</priority>
  </url>`,
  );

writeFileSync(
  join(browser, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
);
console.log(`sitemap.xml: ${urls.length} pages`);

copyFileSync(join(browser, 'index.csr.html'), join(browser, '404.html'));
console.log('404.html: written');
