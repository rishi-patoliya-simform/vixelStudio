import { useLocalSearchParams } from 'expo-router';
import { useExperienceDetail } from '../../../hooks';
import { navigateBack } from '../../../utils';
import type { NatureModalParams } from './NatureModalTypes';

/**
 * Logic of the NatureModal screen: the experience from the `id` param plus the shared detail
 * derivations and the back action.
 * @returns {object} The experience, derived texts, saved flag and handlers.
 */
const useNatureModal = () => {
  const { id } = useLocalSearchParams<NatureModalParams>();
  return { ...useExperienceDetail(id), onBackPress: navigateBack };
};

export default useNatureModal;
