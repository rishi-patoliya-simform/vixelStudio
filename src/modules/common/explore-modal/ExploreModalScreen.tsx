import React from 'react';
import { View } from 'react-native';
import { Text } from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import styleSheet from './ExploreModalStyles';

/**
 * ExploreModal (modal, modal): placeholder until its screen task builds it.
 * @returns {React.ReactElement} A React element.
 */
const ExploreModalScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View
      style={styles.screen}
      testID="screen.ExploreModal"
      accessibilityLabel={Strings.Routes.exploreModal}
    >
      <View style={styles.panel}>
        <Text variant="heading20">{Strings.Routes.exploreModal}</Text>
      </View>
    </View>
  );
};

export default ExploreModalScreen;
ExploreModalScreen.displayName = 'ExploreModalScreen';
