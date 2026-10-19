import type { SvgName } from '../../assets';

export interface EmptyStateProps {
  title: string;
  message?: string;
  icon?: SvgName;
  /** Label of the action button; the button shows only when onAction is set. */
  actionLabel?: string;
  onAction?: () => void;
  testID?: string;
}
