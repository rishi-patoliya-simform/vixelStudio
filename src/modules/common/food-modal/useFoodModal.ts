import { KYOTO_EXPERIENCE_ID } from '../../../constants';
import { useExperienceDetail } from '../../../hooks';
import { navigateBack } from '../../../utils';

/** Accordion rows open on first render (mockup: included and meeting point). */
const DEFAULT_EXPANDED_IDS = ['whatSIncluded', 'meetingPoint'];

/**
 * Logic of the FoodModal screen: the shared detail derivations for the Kyoto food crawl, the
 * accordion rows open at first and the back action.
 * @returns {object} The experience, derived texts, saved flag and handlers.
 */
const useFoodModal = () => ({
  ...useExperienceDetail(KYOTO_EXPERIENCE_ID),
  defaultExpandedIds: DEFAULT_EXPANDED_IDS,
  onBackPress: navigateBack
});

export default useFoodModal;
