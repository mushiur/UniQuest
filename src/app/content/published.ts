import { CountryPage, Guide } from './content';

/**
 * Approved content, built into the live site. Only add pages whose `review.status` is 'approved' with a
 * reviewer and date; anything else is filtered out of production anyway (see isVisible in content.ts).
 */
export const PUBLISHED_COUNTRIES: CountryPage[] = [];
export const PUBLISHED_GUIDES: Guide[] = [];
