import React, { useState } from 'react';
import { View } from 'react-native';
import { Icon, Text, TextInput } from '../../../../components';
import { useTheme } from '../../../../hooks';
import styleSheet from './LoginFieldStyles';
import type { LoginFieldProps } from './LoginFieldTypes';

/**
 * A labelled form field: label, rounded input row (leading icon, input, optional trailing control)
 * and the inline error. Draws the mockup's focus and error rings.
 * @param {LoginFieldProps} props - the props of the field.
 * @returns {React.ReactElement} A React element.
 */
const LoginField: React.FC<LoginFieldProps> = ({
  label,
  icon,
  error,
  trailing,
  testID,
  onLabelPress,
  onFocus,
  onBlur,
  ...inputProps
}): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.field}>
      <Text
        variant="caption135Bold"
        color="textSecondary"
        style={styles.label}
        testID={`${testID}`}
        onPress={onLabelPress}
      >
        {label}
      </Text>
      <View style={[styles.input, focused && styles.inputFocused, !!error && styles.inputError]}>
        <Icon name={icon} size={20} color={focused ? 'primary' : 'textMuted'} />
        <TextInput
          style={styles.text}
          accessibilityLabel={label}
          testID={`${testID}Input`}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          {...inputProps}
        />
        {trailing?.(focused)}
      </View>
      {error ? (
        <Text
          variant="body13"
          color="danger"
          style={styles.error}
          accessibilityLiveRegion="polite"
          testID={`${testID}Error`}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
};

export default LoginField;
LoginField.displayName = 'LoginField';
