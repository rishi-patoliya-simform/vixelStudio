import React from 'react';
import { TextInput as RNTextInput } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme';
import styleSheet from './TextInputStyles';
import type { TextInputProps } from './TextInputTypes';

/**
 * The app's TextInput. Owns font, placeholder and selection colors and font scaling.
 * @param {TextInputProps} props - TextInput props.
 * @returns {React.ReactElement} A React Element.
 */
const TextInput = ({
  style,
  allowFontScaling = false,
  placeholderTextColor,
  selectionColor,
  ...rest
}: TextInputProps) => {
  const { styles, theme } = useTheme(styleSheet);
  return (
    <RNTextInput
      style={[styles.input, style]}
      allowFontScaling={allowFontScaling}
      placeholderTextColor={placeholderTextColor ?? Colors[theme]?.textMuted}
      selectionColor={selectionColor ?? Colors[theme]?.primary}
      {...rest}
    />
  );
};

export default TextInput;
