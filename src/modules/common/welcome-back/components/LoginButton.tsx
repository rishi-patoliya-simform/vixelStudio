import React from 'react';
import { Pressable, Spinner, Text } from '../../../../components';
import { useTheme } from '../../../../hooks';
import { Colors } from '../../../../theme';
import styleSheet from './LoginButtonStyles';
import type { LoginButtonProps } from './LoginButtonTypes';

/**
 * The primary "Log in" button: full width pill, dimmed while disabled, spinner while loading.
 * @param {LoginButtonProps} props - the props of the button.
 * @returns {React.ReactElement} A React element.
 */
const LoginButton: React.FC<LoginButtonProps> = ({
  title,
  disabled = false,
  loading = false,
  testID,
  onPress
}): React.ReactElement => {
  const { styles, theme } = useTheme(styleSheet);

  return (
    <Pressable
      style={[styles.button, disabled && !loading && styles.disabled]}
      disabled={disabled || loading}
      pressScale={0.97}
      guardMs={600}
      accessibilityLabel={title}
      accessibilityState={{ disabled: disabled && !loading, busy: loading }}
      testID={testID}
      onPress={onPress}
    >
      {loading ? (
        <Spinner color={Colors[theme]?.onPrimary} />
      ) : (
        <Text variant="button" color="onPrimary">
          {title}
        </Text>
      )}
    </Pressable>
  );
};

export default LoginButton;
LoginButton.displayName = 'LoginButton';
