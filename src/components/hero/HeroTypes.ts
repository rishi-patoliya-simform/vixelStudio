import type { Colors } from '../../theme';
import type { StyleProp, ViewStyle } from 'react-native';

/** Name of a color in the theme (gradient stops are the static `gradient*` keys). */
export type HeroColorKey = keyof typeof Colors.light;

/**
 * Props of the Hero component (detail-screen cover: a big emoji centered on a diagonal gradient).
 * @property {string} emoji - The emoji drawn in the middle (decorative unless a label is given).
 * @property {[HeroColorKey, HeroColorKey]} colors - Theme color keys of the gradient start and end.
 * @property {number} angle - CSS gradient angle in degrees (mockup: 150).
 * @property {string} accessibilityLabel - Describes the cover for screen readers; hidden when omitted.
 * @property {StyleProp<ViewStyle>} style - Extra container style.
 * @property {string} testID - Test id of the cover.
 */
export interface HeroProps {
  emoji: string;
  colors: [HeroColorKey, HeroColorKey];
  angle?: number;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export const HeroDefaultProps = {
  angle: 150,
  testID: 'hero'
} as const;
