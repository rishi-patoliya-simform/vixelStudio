import { type TextProps as RNTextProps } from 'react-native';
import { textVariantsStyles } from './TextStyles';
import type { TypographyToken } from '../../theme';

export type TextVariant = keyof ReturnType<typeof textVariantsStyles> | TypographyToken;

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  /** Color token name from the theme (default: textPrimary for typography tokens). */
  color?: string;
}

export type TextRef = import('react-native').Text;
