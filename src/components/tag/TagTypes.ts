import type { StyleProp, ViewStyle } from 'react-native';

export interface TagProps {
  /** Text shown inside the tag. */
  label: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}
