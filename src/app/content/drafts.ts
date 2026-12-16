import { CountryPage, Guide } from './content';
import { UK } from './countries/uk';

/**
 * Content waiting for review. Visible only in local development (`npm start`).
 * The production build replaces this file with drafts.prod.ts (see angular.json), so drafts are never
 * shipped to the live site, not even inside the JavaScript.
 *
 * To publish: after an authorised UniQuest representative approves a page, set its `review` fields
 * (status 'approved', reviewedBy, reviewedOn) and `published`, then move its import to published.ts.
 */
export const DRAFT_COUNTRIES: CountryPage[] = [UK];
export const DRAFT_GUIDES: Guide[] = [];
