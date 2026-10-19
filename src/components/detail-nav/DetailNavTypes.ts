import type { SvgName } from '../../assets';
import type { StyleProp, ViewStyle } from 'react-native';

/**
 * Props of the DetailNav component (floating glass back button on the left, action button on the right).
 * @property {() => void} onBackPress - Called when the back button is pressed.
 * @property {() => void} onActionPress - Called when the right action button is pressed.
 * @property {SvgName} actionIcon - Icon of the right action button (default "heart").
 * @property {string} backAccessibilityLabel - Accessibility label of the back button.
 * @property {string} actionAccessibilityLabel - Accessibility label of the action button.
 * @property {StyleProp<ViewStyle>} style - Extra container style.
 * @property {string} testID - Test id of the bar (buttons use it as a prefix).
 */
export interface DetailNavProps {
  onBackPress?: () => void;
  onActionPress?: () => void;
  actionIcon?: SvgName;
  backAccessibilityLabel?: string;
  actionAccessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}
