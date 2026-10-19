import type { SvgName } from '../../assets';

export interface IconProps {
  name: SvgName;
  /** Size in mockup px (scaled). */
  size?: number;
  /** Theme color key; default textPrimary. */
  color?: string;
  /** Raw color value (wins over `color`), for colors computed in styles. */
  tint?: string;
  /** Fills the icon shapes with its color (default outline only). */
  filled?: boolean;
  testID?: string;
}
