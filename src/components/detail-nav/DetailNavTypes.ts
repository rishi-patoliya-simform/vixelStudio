import type { SvgName } from '../../assets';
import type { StyleProp, ViewStyle } from 'react-native';

/**
 * Props of the DetailNav component (floating glass back button on the left, action button on the right).
 * @property {() => void} onBackPress - Called when the back button is pressed.
 * @property {() => void} onActionPress - Called when the right action button is pressed.
 * @property {SvgName} actionIcon - Icon of the right action button (default "heart").
 * @property {string} backAccessibilityLabel - Accessibility label of the back button.
 * @property {string} actionAccessibilityLabel - Accessibility label of the action button.
 * @property {string} actionTestID - Overrides the action button test id (default `<testID>.action`), e.g. `NatureModal.save`.
 * @property {boolean} isActive - Active state of the action (saved heart): icon filled and in the danger color.
 * @property {StyleProp<ViewStyle>} style - Extra container style.
 * @property {string} testID - Test id prefix: the bar is `<testID>.nav`, the buttons `<testID>.back` and `<testID>.action`.
 */
export interface DetailNavProps {
  onBackPress?: () => void;
  onActionPress?: () => void;
  actionIcon?: SvgName;
  backAccessibilityLabel?: string;
  actionAccessibilityLabel?: string;
  actionTestID?: string;
  isActive?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}
