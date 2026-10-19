import React from 'react';
import { View } from 'react-native';
import { Text } from '../../../../components';
import { Strings } from '../../../../constants';
import { useTheme } from '../../../../hooks';
import styleSheet from './LoginHintStyles';

/**
 * The demo hint card under the form (names the password that triggers the error state).
 * @returns {React.ReactElement} A React element.
 */
const LoginHint: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={styles.card}>
      <Text variant="body13" color="textSecondary" style={styles.text}>
        {Strings.WelcomeBack.hintPrefix}
        <Text variant="body13Bold" color="textSecondary">
          {Strings.WelcomeBack.hintDemoPassword}
        </Text>
        {Strings.WelcomeBack.hintSuffix}
      </Text>
    </View>
  );
};

export default LoginHint;
LoginHint.displayName = 'LoginHint';
