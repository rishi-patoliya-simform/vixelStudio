import type { ExperienceItem } from '../../../components';

/** Id of the chip that shows every category. */
export const ALL_CATEGORY_ID = 'all';

/** Ids of the tab bar tabs. */
export type ExploreTabKey = 'home' | 'profile';

/** What the content area shows. */
export type ExploreView = 'loading' | 'error' | 'empty' | 'noMatches' | 'content';

/**
 * What the screen needs from its hook.
 */
export interface UseExploreModalResult {
  categoryId: string;
  featuredItems: ExperienceItem[];
  foundText: string;
  listItems: ExperienceItem[];
  query: string;
  view: ExploreView;
  onCategorySelect: (id: string) => void;
  onExperiencePress: (id: string) => void;
  onQueryChange: (text: string) => void;
  onRetry: () => void;
  onTabChange: (key: string) => void;
}
