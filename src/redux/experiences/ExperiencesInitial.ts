import type { ErrorResponse, Experience } from '../../types';

/** Request status of the experiences list. */
export type ExperiencesStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

/**
 * The state of the experiences list.
 * @property {ExperiencesStatus} status - Where the list request is.
 * @property {Experience[]} items - Every experience.
 * @property {string[]} featuredIds - Ids of the featured carousel.
 * @property {ErrorResponse | undefined} error - The last request error.
 */
export interface ExperiencesStateType {
  status: ExperiencesStatus;
  items: Experience[];
  featuredIds: string[];
  error?: ErrorResponse;
}

/**
 * The initial state of the experiences reducer.
 * @returns {ExperiencesStateType} The initial state.
 */
const INITIAL_STATE: ExperiencesStateType = {
  status: 'idle',
  items: [],
  featuredIds: [],
  error: undefined
};

export default INITIAL_STATE;
