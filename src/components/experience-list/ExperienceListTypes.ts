import type { StyleProp, ViewStyle } from 'react-native';

/** Theme color keys usable as thumbnail gradient stops. */
export type ExperienceGradientColor =
  | 'gradientRust'
  | 'gradientMaroon'
  | 'gradientRose'
  | 'gradientTealDeep'
  | 'gradientAqua'
  | 'gradientPeach'
  | 'gradientTealLight'
  | 'gradientBlue'
  | 'gradientSky'
  | 'gradientAmber';

export interface ExperienceItem {
  /** Stable key of the experience, passed back on press. */
  id: string;
  /** Emoji drawn on the thumbnail. */
  emoji: string;
  title: string;
  /** Place line under the title. */
  location?: string;
  /** Rating text shown after the star, e.g. "4.92". */
  rating?: string;
  /** Optional note appended to the rating, e.g. "Saved". */
  note?: string;
  /** Price text on the right, e.g. "$68". */
  price?: string;
  /** Thumbnail gradient, from top-left to bottom-right. */
  gradient: [ExperienceGradientColor, ExperienceGradientColor];
  /** Overrides the card testID (default `<list testID>.<id>`). */
  testID?: string;
  /** Overrides the default accessibility label. */
  accessibilityLabel?: string;
}

export interface ExperienceCardProps {
  item: ExperienceItem;
  onPress?: (id: string) => void;
  testID?: string;
}

export interface ExperienceListProps {
  items: ExperienceItem[];
  onItemPress?: (id: string) => void;
  /** Style of the outer column (screen margins). */
  style?: StyleProp<ViewStyle>;
  /** Prefix of the cards' testIDs: `<testID>.<id>`. */
  testID?: string;
}
