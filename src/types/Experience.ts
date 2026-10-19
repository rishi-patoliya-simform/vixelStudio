import type { HeroColorKey } from '../components';

/**
 * One experience the detail screens can show.
 * @property {string} id - Stable id, passed as the `id` route param.
 * @property {string} title - Experience name.
 * @property {string} place - City and country.
 * @property {string} category - Category tag text.
 * @property {number} price - Price per person in dollars.
 * @property {string} rating - Rating text.
 * @property {number} hours - Duration in hours.
 * @property {string} emoji - Cover emoji.
 * @property {[HeroColorKey, HeroColorKey]} gradient - Cover gradient color keys.
 * @property {boolean} isRefundable - False when the booking is non-refundable.
 */
export interface Experience {
  id: string;
  title: string;
  place: string;
  category: string;
  price: number;
  rating: string;
  hours: number;
  emoji: string;
  gradient: [HeroColorKey, HeroColorKey];
  isRefundable: boolean;
}

/**
 * Body of GET /experiences.
 * @property {Experience[]} items - Every experience, in display order.
 * @property {string[]} featuredIds - Ids shown in the featured carousel, in order.
 * @property {string} message - Optional server message (the API client reads it on errors).
 */
export interface ExperiencesResponse {
  items: Experience[];
  featuredIds: string[];
  message?: string;
}
