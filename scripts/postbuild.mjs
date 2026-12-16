// Runs after `ng build` (see the "build" script in package.json):
// 1. writes sitemap.xml listing every prerendered page, so it always matches the routes;
// 2. copies the browser-rendered shell to 404.html, which Vercel serves (with status 404) for unknown addresses.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE_URL = 'https://uniquestbd.com';
const dist = 'dist/uniquest-website';
const browser = join(dist, 'browser');

const { routes } = JSON.parse(readFileSync(join(dist, 'prerendered-routes.json'), 'utf8'));

/** The page's real last-change date (dateModified in its JSON-LD), or null when it does not state one. */
function lastModified(path) {
  const file = join(browser, path === '/' ? 'index.html' : `${path.slice(1)}/index.html`);
  const match = readFileSync(file, 'utf8').match(/"dateModified":"(\d{4}-\d{2}-\d{2})"/);
  return match ? match[1] : null;
}

// Google ignores <priority> and <changefreq>, and only trusts <lastmod> when it is accurate, so lastmod is
// written only for pages that state when their content last changed (country pages and guides).
const urls = Object.keys(routes)
  .sort((a, b) => a.length - b.length || a.localeCompare(b))
  .map((path) => {
    const lastmod = lastModified(path);
    return `  <url>\n    <loc>${SITE_URL}${path}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}  </url>`;
  });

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
