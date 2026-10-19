// cspell:ignore Batur Jökulsárlón Cliffside Santorini
import type { Experience } from '../types';

/**
 * Fixture of the experiences (mockup data). Replace with the experiences endpoint once it exists.
 */
export const EXPERIENCES: readonly Experience[] = [
  {
    id: '1',
    title: 'Sunrise hike to Mount Batur',
    place: 'Bali, Indonesia',
    category: 'Adventure',
    price: 68,
    rating: '4.92',
    hours: 6,
    emoji: '🌋',
    gradient: ['gradientPeach', 'gradientRust'],
    isRefundable: true
  },
  {
    id: '2',
    title: 'Kyoto night food crawl',
    place: 'Kyoto, Japan',
    category: 'Food',
    price: 95,
    rating: '4.88',
    hours: 3.5,
    emoji: '🍢',
    gradient: ['gradientRose', 'gradientMaroon'],
    isRefundable: true
  },
  {
    id: '3',
    title: 'Glacier lagoon kayaking',
    place: 'Jökulsárlón, Iceland',
    category: 'Nature',
    price: 132,
    rating: '4.97',
    hours: 3,
    emoji: '🧊',
    gradient: ['gradientAqua', 'gradientTealDeep'],
    isRefundable: false
  },
  {
    id: '4',
    title: 'Cliffside yoga and sound bath',
    place: 'Santorini, Greece',
    category: 'Wellness',
    price: 55,
    rating: '4.81',
    hours: 1.5,
    emoji: '🧘',
    gradient: ['gradientSky', 'gradientBlue'],
    isRefundable: true
  },
  {
    id: '5',
    title: 'Medina spice market walk',
    place: 'Marrakech, Morocco',
    category: 'Food',
    price: 38,
    rating: '4.85',
    hours: 4,
    emoji: '🌶️',
    gradient: ['gradientAmber', 'gradientRust'],
    isRefundable: true
  }
];

/** Experience shown when the route has no (or an unknown) id: the one the mockup captures. */
export const DEFAULT_EXPERIENCE_ID = '3';

/** Id of the Kyoto night food crawl, the experience the FoodModal route shows. */
export const KYOTO_EXPERIENCE_ID = '2';

/** Ids of the experiences the mockup starts as saved (the profile sheet counts 1). */
export const INITIAL_SAVED_IDS: readonly string[] = ['2'];

/** Ids of the experiences in the featured carousel of the explore screen, in order. */
export const FEATURED_EXPERIENCE_IDS: readonly string[] = ['3', '1', '2'];
