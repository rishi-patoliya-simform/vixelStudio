import type { StyleProp, ViewStyle } from 'react-native';

export interface SkeletonProps {
  /** block: rounded rectangle, line: one text line, circle: avatar. */
  variant?: 'block' | 'line' | 'circle';
  /** Width in mockup px (scaled). Percent strings pass through. */
  width?: number | `${number}%`;
  /** Height in mockup px (scaled). */
  height?: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
}
