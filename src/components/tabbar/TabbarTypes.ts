import type { SvgName } from '../../assets';
import type { StyleProp, ViewStyle } from 'react-native';

export interface TabbarItem {
  /** Stable key of the tab. */
  key: string;
  /** Visible label. */
  label: string;
  /** Icon name from the app icon set. */
  icon: SvgName;
  /** Optional testID of the tab button (default `<testID>.<key>`). */
  testID?: string;
}

export interface TabbarProps {
  /** The tabs, in order. */
  tabs: TabbarItem[];
  /** Key of the selected tab. */
  activeKey: string;
  /** Called with the key of the pressed tab. */
  onChange?: (key: string) => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}
