import React from 'react';
import { View } from 'react-native';
import { Text } from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import styleSheet from './WelcomeBackStyles';

/**
 * WelcomeBack (screen, stack): placeholder until its screen task builds it.
 * @returns {React.ReactElement} A React element.
 */
const WelcomeBackScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View
      style={styles.screen}
      testID="screen.WelcomeBack"
      accessibilityLabel={Strings.Routes.welcomeBack}
    >
      <Text variant="heading20">{Strings.Routes.welcomeBack}</Text>
    </View>
  );
};

export default WelcomeBackScreen;
WelcomeBackScreen.displayName = 'WelcomeBackScreen';
