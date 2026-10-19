import { useEffect, useState } from 'react';
import { INITIAL_SAVED_IDS, ROUTES, Strings } from '../../../constants';
import { useDebouncedValue } from '../../../hooks';
import {
  ExperiencesActions,
  ExperiencesSelectors,
  useAppDispatch,
  useAppSelector
} from '../../../redux';
import { navigateWithPush } from '../../../utils';
import { ALL_CATEGORY_ID, type ExploreView, type UseExploreModalResult } from './ExploreModalTypes';
import type { ExperienceItem } from '../../../components';
import type { Experience } from '../../../types';

const FOOD_CATEGORY = 'food';

/**
 * Turns a title into a camelCase test id ("Kyoto night food crawl" gives "kyotoNightFoodCrawl").
 * @param {string} title - The experience title.
 * @returns {string} The camelCase id.
 */
const toTestId = (title: string): string =>
  title
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((word, index) =>
      index === 0
        ? word.charAt(0).toLowerCase() + word.slice(1)
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join('');

/**
 * Maps an experience to the shared list item.
 * @param {Experience} experience - The experience from the store.
 * @returns {ExperienceItem} The card data.
 */
const toItem = (experience: Experience): ExperienceItem => ({
  id: experience.id,
  emoji: experience.emoji,
  title: experience.title,
  location: experience.place,
  rating: experience.rating,
  note: INITIAL_SAVED_IDS.includes(experience.id) ? Strings.Explore.saved : undefined,
  price: `$${experience.price}`,
  gradient: experience.gradient as ExperienceItem['gradient'],
  testID: `ExploreModal.${toTestId(experience.title)}`
});

/**
 * Logic of the ExploreModal screen: loads the experiences through the experiences slice, keeps
 * the category and the (debounced) search text, derives the featured and filtered lists and the
 * view to show, and opens the detail overlays and the profile sheet.
 * @returns {UseExploreModalResult} Lists, filter state, view and handlers for the screen.
 */
const useExploreModal = (): UseExploreModalResult => {
  const dispatch = useAppDispatch();
  const experiences = useAppSelector(ExperiencesSelectors.getItems);
  const featuredIds = useAppSelector(ExperiencesSelectors.getFeaturedIds);
  const status = useAppSelector(ExperiencesSelectors.getStatus);
  const [categoryId, setCategoryId] = useState(ALL_CATEGORY_ID);
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query.trim().toLowerCase());

  /**
   * Requests the experiences list.
   * @returns {void}
   */
  const load = () => dispatch(ExperiencesActions.fetchExperiences({}));

  useEffect(() => {
    const request = dispatch(ExperiencesActions.fetchExperiences({}));
    return () => request.abort();
  }, [dispatch]);

  const filtered = experiences.filter(
    (item) =>
      (categoryId === ALL_CATEGORY_ID || item.category.toLowerCase() === categoryId) &&
      (!debouncedQuery || `${item.title}${item.place}`.toLowerCase().includes(debouncedQuery))
  );
  const featured = featuredIds
    .map((id) => experiences.find((item) => item.id === id))
    .filter((item): item is Experience => !!item);

  let view: ExploreView = 'content';
  if (experiences.length === 0 && (status === 'idle' || status === 'loading')) {
    view = 'loading';
  } else if (experiences.length === 0 && status === 'failed') {
    view = 'error';
  } else if (experiences.length === 0) {
    view = 'empty';
  } else if (filtered.length === 0) {
    view = 'noMatches';
  }

  /**
   * Opens the detail overlay of an experience: food opens FoodModal, the others NatureModal.
   * @param {string} id - The experience id.
   * @returns {void}
   */
  const onExperiencePress = (id: string): void => {
    const experience = experiences.find((item) => item.id === id);
    const isFood = experience?.category.toLowerCase() === FOOD_CATEGORY;
    navigateWithPush(isFood ? ROUTES.FoodModal : ROUTES.NatureModal, { id });
  };

  /**
   * Handles a tab press: Profile opens the profile sheet, Home is the current screen.
   * @param {string} key - The pressed tab key.
   * @returns {void}
   */
  const onTabChange = (key: string): void => {
    if (key === 'profile') {
      navigateWithPush(ROUTES.AvaMitchellSheet);
    }
  };

  return {
    categoryId,
    featuredItems: featured.map(toItem),
    foundText: `${filtered.length} ${Strings.Explore.found}`,
    listItems: filtered.map(toItem),
    query,
    view,
    onCategorySelect: setCategoryId,
    onExperiencePress,
    onQueryChange: setQuery,
    onRetry: load,
    onTabChange
  };
};

export default useExploreModal;
