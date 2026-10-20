import type { StyleProp, ViewStyle } from 'react-native';

export interface SearchProps {
  /** Current text (controlled). */
  value?: string;
  /** Called with the new text on every change. */
  onChangeText?: (text: string) => void;
  /** Called when the keyboard search key is pressed. */
  onSubmit?: () => void;
  /** Called when the field gains or loses focus. */
  onFocusChange?: (focused: boolean) => void;
  /** Called when the filters button is pressed. */
  onFiltersPress?: () => void;
  /** Placeholder text of the field. */
  placeholder?: string;
  /** Style of the outer row (margins come from the screen). */
  customStyle?: StyleProp<ViewStyle>;
  /** Prefix of the inner controls' testIDs (`<testID>.input`, `<testID>.filters`). */
  testID?: string;
  /** Overrides the field's testID (default `<testID>.input`). */
  inputTestID?: string;
  /** Overrides the filters button's testID (default `<testID>.filters`). */
  filtersTestID?: string;
  /** Accessibility label of the field. */
  accessibilityLabel?: string;
  /** Accessibility label of the filters button. */
  filtersAccessibilityLabel?: string;
}

export const SearchDefaultProps: Partial<SearchProps> = {
  testID: 'search'
} as const;
