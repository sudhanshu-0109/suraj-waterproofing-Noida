import type { Review } from "./types";

/**
 * Verified, consented customer reviews from Google Business Profile.
 * Fake demonstration reviews have been removed.
 * When genuine GBP reviews are supplied with consent, add 3–4 entries with:
 * `isSample: false`, `consent: true`, and each genuine `url` permalink.
 */
export const REVIEWS: Review[] = [];
