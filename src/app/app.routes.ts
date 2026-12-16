import { Routes } from '@angular/router';
import { visibleCountries, visibleGuides } from './content/registry';
import { RouteSeo } from './core/seo';
import { SERVICES } from './data/services';

/** Brand suffix for page titles. Keep titles under about 60 characters so Google shows them in full. */
const BRAND = 'UniQuest Education';

const seo = (value: RouteSeo) => ({ seo: value });

export const routes: Routes = [
  {
    path: '',
    title: `Education Consultancy in Bangladesh | ${BRAND}`,
    data: seo({
      kind: 'home',
      description:
        'Education and study abroad consultancy in Dhaka, Bangladesh. Admissions, student visas, air tickets, family migration and embassy appointments for 13 countries.',
    }),
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  // One route per service, for example /services/study-abroad
  ...SERVICES.map((s) => ({
    path: `services/${s.slug}`,
    title: `${s.metaTitle} | ${BRAND}`,
    data: { slug: s.slug, ...seo({ kind: 'service' }) },
    loadComponent: () => import('./pages/service/service').then((m) => m.ServicePage),
  })),
  {
    path: 'contact',
    title: `Contact UniQuest | Education Consultancy in Dhaka`,
    data: seo({
      kind: 'contact',
      description:
        "Visit, call or WhatsApp UniQuest Education Ltd. at Bari Momen's Heights, Road 12, Dhaka 1213 to book a study abroad, visa or migration consultation.",
    }),
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactPage),
  },
  // Country pages, e.g. /study-in/uk, and guides, e.g. /guides/<slug>. Only approved content gets a route in
  // a production build (drafts appear in local development only); see src/app/content/content.ts.
  ...visibleCountries().map((c) => ({
    path: `study-in/${c.slug}`,
    title: `${c.metaTitle} | ${BRAND}`,
    data: { contentKind: 'country', slug: c.slug, ...seo({ kind: 'country' }) },
    loadComponent: () => import('./pages/content-page/content-page').then((m) => m.ContentPage),
  })),
  ...(visibleGuides().length
    ? [
        {
          path: 'guides',
          title: `Study Abroad Guides for Bangladeshi Students | ${BRAND}`,
          data: seo({
            kind: 'guides',
            description:
              'Guides for students in Bangladesh on university admission, student visas, English tests, costs and embassy appointments, checked against official sources.',
          }),
          loadComponent: () => import('./pages/guides/guides').then((m) => m.GuidesPage),
        },
      ]
    : []),
  ...visibleGuides().map((g) => ({
    path: `guides/${g.slug}`,
    title: `${g.metaTitle} | ${BRAND}`,
    data: { contentKind: 'guide', slug: g.slug, ...seo({ kind: 'guide' }) },
    loadComponent: () => import('./pages/content-page/content-page').then((m) => m.ContentPage),
  })),
  // Unknown addresses show a "not found" page (marked noindex) instead of quietly showing the home page,
  // which search engines would treat as duplicate content.
  {
    path: '**',
    title: `Page not found | ${BRAND}`,
    data: seo({ kind: 'not-found' }),
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundPage),
  },
];
