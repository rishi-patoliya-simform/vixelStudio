import type { StyleProp, ViewStyle } from 'react-native';

/**
 * Props of the SectionHeader component (section title on the left, optional secondary text such as a result count on the right).
 * @property {string} title - The section title (e.g. "All experiences").
 * @property {string} meta - Optional secondary text on the right (e.g. "5 found").
 * @property {StyleProp<ViewStyle>} style - Extra container style.
 * @property {string} testID - Test id of the header (the texts use it as a prefix).
 */
export interface SectionHeaderProps {
  title: string;
  meta?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}
