import type { StyleProp, ViewStyle } from 'react-native';

/**
 * Props of the Head component (screen header: title on the left, gradient avatar on the right).
 * @property {string} title - The screen title (e.g. "Explore").
 * @property {string} eyebrow - Optional small line above the title (e.g. a greeting).
 * @property {string} initials - Initials drawn in the avatar (e.g. "AM").
 * @property {() => void} onAvatarPress - Makes the avatar pressable (e.g. opens the profile sheet).
 * @property {string} avatarAccessibilityLabel - Accessibility label of the avatar button.
 * @property {StyleProp<ViewStyle>} style - Extra container style.
 * @property {string} testID - Test id of the header (inner controls use it as a prefix).
 */
export interface HeadProps {
  title: string;
  eyebrow?: string;
  initials: string;
  onAvatarPress?: () => void;
  avatarAccessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}
