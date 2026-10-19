import type { SvgName } from '../../../../assets';
import type { TextInputProps } from '../../../../components';
import type { ReactNode } from 'react';

/**
 * Props of the LoginField section.
 * @property {string} label - The label above the input.
 * @property {SvgName} icon - The leading icon.
 * @property {string} [error] - The inline error under the input.
 * @property {(focused: boolean) => ReactNode} [trailing] - Renders a control after the input (the password eye), told whether the field is focused.
 * @property {string} testID - Base testID: `<id>` on the label, `<id>Input` and `<id>Error`.
 * @property {() => void} [onLabelPress] - Called when the label is tapped (focuses the input).
 */
export interface LoginFieldProps extends TextInputProps {
  label: string;
  icon: SvgName;
  error?: string;
  trailing?: (focused: boolean) => ReactNode;
  testID: string;
  onLabelPress?: () => void;
}
