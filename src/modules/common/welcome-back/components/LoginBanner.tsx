import React from 'react';
import { View } from 'react-native';
import { Text } from '../../../../components';
import { useTheme } from '../../../../hooks';
import styleSheet from './LoginBannerStyles';

/**
 * The login error banner (wrong email / password).
 * @param {{ message: string }} props - the message to show.
 * @returns {React.ReactElement} A React element.
 */
const LoginBanner: React.FC<{ message: string }> = ({ message }): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={styles.banner} accessibilityRole="alert" testID="WelcomeBack.loginError">
      <Text variant="label14Semi" color="danger">
        {message}
      </Text>
    </View>
  );
};

export default LoginBanner;
LoginBanner.displayName = 'LoginBanner';
