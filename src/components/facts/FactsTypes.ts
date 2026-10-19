import type { StyleProp, ViewStyle } from 'react-native';

/**
 * A single fact tile: a small label above a bold value.
 * @property {string} label - The fact label (e.g. "Duration").
 * @property {string} value - The fact value (e.g. "3 hours").
 */
export interface FactItem {
  label: string;
  value: string;
}

/**
 * Props of the Facts component (a two-column grid of label/value tiles).
 * @property {FactItem[]} items - The facts to show, two per row.
 * @property {StyleProp<ViewStyle>} style - Extra container style.
 * @property {string} testID - Test id of the grid (tiles use it as a prefix).
 */
export interface FactsProps {
  items: FactItem[];
  style?: StyleProp<ViewStyle>;
  testID?: string;
}
