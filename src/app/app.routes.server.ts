import { RenderMode, ServerRoute } from '@angular/ssr';
import { visibleCountries, visibleGuides } from './content/registry';
import { SERVICES } from './data/services';

/**
 * Every known page is prerendered to its own HTML file at build time, so search engines and link
 * previews (WhatsApp, Facebook, LinkedIn) see the full content and tags without running JavaScript.
 * Unknown addresses fall back to the browser-rendered "not found" page (index.csr.html).
 */
export const serverRoutes: ServerRoute[] = [
  ...[
    '',
    'contact',
    ...SERVICES.map((s) => `services/${s.slug}`),
    ...visibleCountries().map((c) => `study-in/${c.slug}`),
    ...(visibleGuides().length ? ['guides'] : []),
    ...visibleGuides().map((g) => `guides/${g.slug}`),
  ].map((path) => ({
    path,
    renderMode: RenderMode.Prerender as const,
  })),
  { path: '**', renderMode: RenderMode.Client },
];
