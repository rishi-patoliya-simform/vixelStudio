import type { StyleProp, ViewStyle } from 'react-native';

/**
 * One accordion row.
 * @property {string} id - Stable key of the row.
 * @property {string} title - Header text.
 * @property {string} body - Collapsible text; without it the row is a plain header with no chevron.
 */
export interface AccordionItem {
  id: string;
  title: string;
  body?: string;
}

/**
 * Props of the Accordion component (stacked rows that expand independently).
 * @property {AccordionItem[]} items - The rows.
 * @property {string[]} defaultExpandedIds - Ids of the rows open on first render.
 * @property {StyleProp<ViewStyle>} style - Extra container style.
 * @property {string} testID - Test id prefix (rows use `<testID>.<id>`).
 */
export interface AccordionProps {
  items: AccordionItem[];
  defaultExpandedIds?: string[];
  style?: StyleProp<ViewStyle>;
  testID?: string;
}
