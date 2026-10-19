import React from 'react';
import { Text as RNText } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors, Typography } from '../../theme';
import { textVariantsStyles } from './TextStyles';
import { type TextProps } from './TextTypes';

/**
 * A customizable Text component with variant-based styling and theme support.
 * App-wide text knobs (font scaling, typography tokens, default color) live here.
 * @param {TextProps} props - The props for the Text component.
 * @param {TextVariant} [props.variant='body'] - A kit variant or a design typography token.
 * @param {StyleProp<TextStyle>} [props.style] - Additional custom styles.
 * @param {React.ReactNode} props.children - The text content.
 * @returns {JSX.Element} A styled Text component.
 */
const Text = ({
  variant = 'body',
  style,
  children,
  allowFontScaling = false,
  color,
  ...rest
}: TextProps) => {
  const { styles, theme } = useTheme(textVariantsStyles);
  const isToken = variant in Typography;
  const tokenStyle = isToken
    ? {
        ...Typography[variant as keyof typeof Typography],
        color: Colors[theme]?.textPrimary
      }
    : styles[variant as keyof typeof styles];
  const colorStyle = color
    ? { color: Colors[theme]?.[color as keyof (typeof Colors)['light']] }
    : undefined;

  return (
    <RNText style={[tokenStyle, colorStyle, style]} allowFontScaling={allowFontScaling} {...rest}>
      {children}
    </RNText>
  );
};

export default Text;
