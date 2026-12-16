import { CONTACT, DESTINATION_OPTIONS, FAQS } from '../data/site';
import { SERVICES, ServiceInfo } from '../data/services';

/** The live address of the site, without a trailing slash. Used for canonical links, sitemaps and social previews. */
export const SITE_URL = CONTACT.websiteHref.replace(/\/$/, '');
export const SITE_NAME = CONTACT.company;
export const SOCIAL_IMAGE = {
  url: `${SITE_URL}/images/uniquest-cover.jpg`,
  width: 1600,
  height: 817,
  alt: 'UniQuest Education Ltd.: Study. Work. Settle. Succeed. Study and migration consultancy in Dhaka for 13 countries',
};

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export type PageKind = 'home' | 'service' | 'contact' | 'not-found';

export interface PageInfo {
  kind: PageKind;
  url: string;
  title: string;
  description: string;
  service?: ServiceInfo;
}

type Node = Record<string, unknown>;

/** '+8801787228778' from 'tel:+8801787228778' or 'https://wa.me/8801556433539'. */
function phoneFrom(href: string): string {
  return '+' + href.replace(/\D/g, '');
}

export function serviceUrl(s: ServiceInfo): string {
  return `${SITE_URL}/services/${s.slug}`;
}

function organization(): Node {
  const hours = CONTACT.openingHours;
  return {
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: CONTACT.company,
    alternateName: 'UniQuest',
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/icons/icon-512.png`, width: 512, height: 512 },
    image: SOCIAL_IMAGE.url,
    description:
      'Study abroad and migration consultancy in Dhaka, Bangladesh: admissions, student visas, visa processing, air ticketing, family migration and embassy appointment booking.',
    telephone: phoneFrom(CONTACT.phoneHref),
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.postal.street,
      addressLocality: CONTACT.postal.locality,
      postalCode: CONTACT.postal.postalCode,
      addressCountry: CONTACT.postal.countryCode,
    },
    hasMap: CONTACT.mapsHref,
    areaServed: { '@type': 'Country', name: 'Bangladesh' },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: hours.days, opens: hours.opens, closes: hours.closes },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: phoneFrom(CONTACT.phoneHref),
        email: CONTACT.email,
        areaServed: 'BD',
        availableLanguage: ['English', 'Bengali'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        name: 'WhatsApp',
        telephone: phoneFrom(CONTACT.whatsappHref),
        url: CONTACT.whatsappHref,
        areaServed: 'BD',
        availableLanguage: ['English', 'Bengali'],
      },
    ],
    sameAs: [CONTACT.instagramHref, CONTACT.messengerHref].filter(Boolean),
    knowsAbout: [
      'Study abroad',
      'University admission',
      'Student visa',
      'Visa processing',
      'Air ticketing',
      'Family migration',
      'Dependant visa',
      'Embassy appointment booking',
      ...DESTINATION_OPTIONS.map((c) => `Study in ${c}`),
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Study abroad and migration services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', '@id': `${serviceUrl(s)}#service`, name: s.name, url: serviceUrl(s) },
      })),
    },
  };
}

function website(): Node {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: 'UniQuest',
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}

function breadcrumbs(page: PageInfo, trail: { name: string; url: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${page.url}#breadcrumb`,
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function webPage(page: PageInfo, type: string, extra: Node = {}): Node {
  return {
    '@type': type,
    '@id': `${page.url}#webpage`,
    url: page.url,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: SOCIAL_IMAGE.url },
    inLanguage: 'en',
    ...extra,
  };
}

/**
 * Schema.org data for one page, in Google's recommended JSON-LD form.
 * Test it at https://search.google.com/test/rich-results after launch.
 * The success stories are deliberately left out: Google does not show review stars a business writes about itself.
 */
export function structuredData(page: PageInfo): Node | null {
  if (page.kind === 'not-found') return null;
  const home = { name: 'Home', url: `${SITE_URL}/` };
  const graph: Node[] = [organization(), website()];

  if (page.kind === 'home') {
    graph.push(
      webPage(page, 'FAQPage', {
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }),
    );
  } else if (page.kind === 'service' && page.service) {
    const s = page.service;
    graph.push(
      webPage(page, 'WebPage', { breadcrumb: { '@id': `${page.url}#breadcrumb` }, mainEntity: { '@id': `${page.url}#service` } }),
      breadcrumbs(page, [home, { name: s.name, url: page.url }]),
      {
        '@type': 'Service',
        '@id': `${page.url}#service`,
        name: s.name,
        serviceType: s.name,
        description: s.metaDescription,
        url: page.url,
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'Bangladesh' },
        audience: { '@type': 'Audience', audienceType: s.audience.join('; ') },
      },
    );
  } else if (page.kind === 'contact') {
    graph.push(
      webPage(page, 'ContactPage', { breadcrumb: { '@id': `${page.url}#breadcrumb` } }),
      breadcrumbs(page, [home, { name: 'Contact', url: page.url }]),
    );
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
