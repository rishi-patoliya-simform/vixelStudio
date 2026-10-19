import type { ExperienceItem } from '../../../../components';

/**
 * Props of the featured carousel.
 * @property {ExperienceItem[]} items - The featured experiences.
 * @property {(id: string) => void} onItemPress - Called with the id of the pressed slide.
 * @property {string} testID - Prefix of the slides' and dots' testIDs.
 */
export interface FeaturedCarouselProps {
  items: ExperienceItem[];
  onItemPress: (id: string) => void;
  testID: string;
}
