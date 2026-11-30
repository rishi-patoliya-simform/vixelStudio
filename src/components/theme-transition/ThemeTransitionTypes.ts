import type { ThemeMode } from '../../theme';
import type { ReactNode } from 'react';

export interface ThemeTransitionProviderProps {
  /** The app tree the transition covers. */
  children: ReactNode;
  /** Fade length in milliseconds. */
  duration?: number;
  testID?: string;
}

export interface ThemeTransitionContextValue {
  /** Switches to the given theme, cross-fading from a snapshot of the current screen. */
  changeThemeAnimated: (value: ThemeMode) => void;
}

export const ThemeTransitionDefaultProps: Partial<ThemeTransitionProviderProps> = {
  duration: 500,
  testID: 'theme-transition'
} as const;
