import { CountryPage, Guide, isVisible } from './content';
import { DRAFT_COUNTRIES, DRAFT_GUIDES } from './drafts';
import { PUBLISHED_COUNTRIES, PUBLISHED_GUIDES } from './published';

/**
 * All country pages and guides: approved ones from published.ts, drafts from drafts.ts (empty in production).
 * Write each page as a file under countries/ or guides/. Order sets the order on listing pages.
 */
export const COUNTRY_PAGES: CountryPage[] = [...PUBLISHED_COUNTRIES, ...DRAFT_COUNTRIES];
export const GUIDES: Guide[] = [...PUBLISHED_GUIDES, ...DRAFT_GUIDES];

/** Pages that exist in this build: approved ones, plus drafts in local development only. */
export const visibleCountries = (): CountryPage[] => COUNTRY_PAGES.filter(isVisible);
export const visibleGuides = (): Guide[] => GUIDES.filter(isVisible);

export type ContentRef =
  | { kind: 'country'; content: CountryPage }
  | { kind: 'guide'; content: Guide };

export function findContent(kind: 'country' | 'guide', slug: string): ContentRef | undefined {
  if (kind === 'country') {
    const content = COUNTRY_PAGES.find((c) => c.slug === slug);
    return content && { kind, content };
  }
  const content = GUIDES.find((g) => g.slug === slug);
  return content && { kind, content };
}

/** Link to a destination's country page, or null when it has no page in this build. */
export function countryPath(code: string): string | null {
  const page = visibleCountries().find((c) => c.code === code);
  return page ? `/study-in/${page.slug}` : null;
}
