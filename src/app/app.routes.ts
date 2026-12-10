import { Routes } from '@angular/router';
import { SERVICES } from './data/services';

const SITE = 'UniQuest Education Ltd.';

export const routes: Routes = [
  {
    path: '',
    title: `${SITE} | Study & Migration Consultancy in Dhaka`,
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  // One route per service, for example /services/study-abroad
  ...SERVICES.map((s) => ({
    path: `services/${s.slug}`,
    title: `${s.name} | ${SITE}`,
    data: { slug: s.slug },
    loadComponent: () => import('./pages/service/service').then((m) => m.ServicePage),
  })),
  {
    path: 'contact',
    title: `Contact | ${SITE}`,
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactPage),
  },
  { path: '**', redirectTo: '' },
];
