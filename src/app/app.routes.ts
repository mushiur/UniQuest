import { Routes } from '@angular/router';
import { RouteSeo } from './core/seo';
import { SERVICES } from './data/services';

/** Brand suffix for page titles. Keep titles under about 60 characters so Google shows them in full. */
const BRAND = 'UniQuest Education';

const seo = (value: RouteSeo) => ({ seo: value });

export const routes: Routes = [
  {
    path: '',
    title: `${BRAND} | Study Abroad & Visa Consultancy in Dhaka`,
    data: seo({
      kind: 'home',
      description:
        'Study abroad & migration consultancy in Dhaka. UniQuest handles admissions, student visas, air tickets, family migration and embassy dates for 13 countries.',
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
    title: `Contact Us | ${BRAND}, Dhaka`,
    data: seo({
      kind: 'contact',
      description:
        "Call, WhatsApp or visit UniQuest Education Ltd. at Bari Momen's Heights, Road 12, Dhaka 1213 to book your study abroad, visa or migration consultation.",
    }),
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactPage),
  },
  // Unknown addresses show a "not found" page (marked noindex) instead of quietly showing the home page,
  // which search engines would treat as duplicate content.
  {
    path: '**',
    title: `Page not found | ${BRAND}`,
    data: seo({ kind: 'not-found' }),
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundPage),
  },
];
