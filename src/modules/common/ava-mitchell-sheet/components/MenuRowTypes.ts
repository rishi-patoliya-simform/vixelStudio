import type { SvgName } from '../../../../assets';

export interface MenuRowProps {
  icon: SvgName;
  title: string;
  subtitle?: string;
  /** Draws the divider line above the row. */
  hasTopBorder?: boolean;
  /** Switch state; the switch shows only when this and `onToggle` are given. */
  isOn?: boolean;
  switchTestID?: string;
  onToggle?: () => void;
}
