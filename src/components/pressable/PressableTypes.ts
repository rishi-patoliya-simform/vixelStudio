import type { ComponentProps, ComponentRef } from 'react';
import type { Pressable as RNPressable } from 'react-native';

export interface PressableProps extends ComponentProps<typeof RNPressable> {
  /** Scale while pressed (the mockup's :active transform). 1 = no scale. */
  pressScale?: number;
  /** Opacity while pressed. 1 = no change. */
  pressOpacity?: number;
  /** Ignore presses closer together than this many ms (double-tap guard). 0 = off. */
  guardMs?: number;
  /** Called on every accepted press (hook for haptics). */
  onPressFeedback?: () => void;
}

export type PressableRef = ComponentRef<typeof RNPressable>;
