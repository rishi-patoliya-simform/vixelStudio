import type { ExperiencesStateType, ExperiencesStatus } from './ExperiencesInitial';
import type { ErrorResponse, Experience } from '../../types';
import type { RootStateType } from '../Store';

/**
 * The selectors of the experiences state.
 * @typedef {Object} ExperiencesSelectorsType
 */
interface ExperiencesSelectorsType {
  getExperiences: (state: RootStateType) => ExperiencesStateType;
  getItems: (state: RootStateType) => Experience[];
  getFeaturedIds: (state: RootStateType) => string[];
  getStatus: (state: RootStateType) => ExperiencesStatus;
  getError: (state: RootStateType) => ErrorResponse | undefined;
}

/**
 * The selectors of the experiences state.
 * @type {ExperiencesSelectorsType}
 */
const ExperiencesSelectors: ExperiencesSelectorsType = {
  getExperiences: (state: RootStateType): ExperiencesStateType => state.experiences,
  getItems: (state: RootStateType): Experience[] => state.experiences.items,
  getFeaturedIds: (state: RootStateType): string[] => state.experiences.featuredIds,
  getStatus: (state: RootStateType): ExperiencesStatus => state.experiences.status,
  getError: (state: RootStateType): ErrorResponse | undefined => state.experiences.error
};

export default ExperiencesSelectors;
