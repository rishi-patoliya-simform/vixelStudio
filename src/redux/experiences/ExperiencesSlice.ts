import {
  createSlice,
  type ActionReducerMapBuilder,
  type Draft,
  type PayloadAction
} from '@reduxjs/toolkit';
import { createAsyncThunkWithCancelToken } from '../../configs';
import { APIConst, ToolkitAction } from '../../constants';
import INITIAL_STATE, { type ExperiencesStateType } from './ExperiencesInitial';
import type { ErrorResponse, ExperiencesResponse } from '../../types';

/**
 * Thunk of GET /experiences (list of experiences plus the featured ids).
 * @param {string} typePrefix - The thunk type.
 * @param {Method} method - GET.
 * @param {string} url - The endpoint path.
 */
const fetchExperiences = createAsyncThunkWithCancelToken<ExperiencesResponse>(
  ToolkitAction.experiences,
  'GET',
  APIConst.experiences
);

/**
 * The experiences slice of the redux store.
 * @param {ExperiencesStateType} state - The current state.
 * @returns {ExperiencesStateType} The new state.
 */
const experiencesSlice = createSlice({
  name: 'experiences',
  initialState: INITIAL_STATE,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<ExperiencesStateType>) => {
    builder.addCase(fetchExperiences.pending, (state: Draft<ExperiencesStateType>) => {
      state.status = 'loading';
      state.error = undefined;
    });
    builder.addCase(
      fetchExperiences.fulfilled,
      (state: Draft<ExperiencesStateType>, action: PayloadAction<ExperiencesResponse>) => {
        state.status = 'succeeded';
        state.items = action.payload.items;
        state.featuredIds = action.payload.featuredIds;
      }
    );
    builder.addCase(
      fetchExperiences.rejected,
      (state: Draft<ExperiencesStateType>, action: PayloadAction<ErrorResponse | undefined>) => {
        state.status = 'failed';
        state.error = action.payload;
      }
    );
  }
});

/* Exporting the reducer function that will be used in the root reducer. */
export const ExperiencesReducer = experiencesSlice.reducer;

/**
 * All the actions of the experiences slice.
 * @returns {Object} The actions.
 */
export const ExperiencesActions = { ...experiencesSlice.actions, fetchExperiences };
