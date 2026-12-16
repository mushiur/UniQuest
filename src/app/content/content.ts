import { isDevMode } from '@angular/core';
import { Faq } from '../data/site';

/**
 * Country pages and guides.
 *
 * Publishing rule: a page goes live only after an authorised UniQuest representative has reviewed it.
 * Until `review.status` is 'approved' with a reviewer and a date, the page is a draft:
 * - the production build does not create it, link to it, or list it in the sitemap;
 * - `npm start` shows it locally (with a "Draft" banner and noindex) so it can be reviewed.
 *
 * Every fact about visas, fees, requirements or scholarships must come from an official source listed in
 * `sources` (government, embassy, official visa centre or university), with the date it was checked.
 */

export interface Source {
  title: string;
  publisher: string;
  url: string;
  /** Date the source was last checked, YYYY-MM-DD. */
  checked: string;
}

export interface ContentSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Optional closing note, shown with an info icon (for "check the official page" reminders). */
  note?: string;
}

export interface Review {
  status: 'draft' | 'approved';
  /** Name and role of the UniQuest representative who approved the page. Never filled in by a developer. */
  reviewedBy: string;
  /** YYYY-MM-DD */
  reviewedOn: string;
}

interface ContentBase {
  slug: string;
  /** The one search phrase this page is built for (see the keyword map); no other page targets it. */
  keyword: string;
  /** Search result title (before the brand), about 40–55 characters. */
  metaTitle: string;
  /** About 140–160 characters. */
  metaDescription: string;
  h1: string;
  lead: string;
  sections: ContentSection[];
  faqs: Faq[];
  sources: Source[];
  /** Service page this content leads to (a SERVICES slug). */
  service: string;
  /** First publication date, YYYY-MM-DD (set when approved). */
  published: string;
  /** Last content change, YYYY-MM-DD. Shown on the page and used in the sitemap. */
  updated: string;
  review: Review;
}

export interface CountryPage extends ContentBase {
  /** Matches a code in DESTINATIONS (data/site.ts). */
  code: string;
  country: string;
}

export interface Guide extends ContentBase {
  category: string;
  /** Country pages this guide relates to (CountryPage slugs). */
  countries: string[];
}

export function isApproved(c: ContentBase): boolean {
  return c.review.status === 'approved' && !!c.review.reviewedBy.trim() && !!c.review.reviewedOn;
}

/** Drafts are visible only in local development (`npm start`), never in a production build. */
export function isVisible(c: ContentBase): boolean {
  return isApproved(c) || isDevMode();
}

/** "16 December 2026" */
export function formatDate(iso: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${d} ${months[m - 1]} ${y}`;
}
