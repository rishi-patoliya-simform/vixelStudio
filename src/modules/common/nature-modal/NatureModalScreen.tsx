import React from 'react';
import { View } from 'react-native';
import { Text } from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import styleSheet from './NatureModalStyles';

/**
 * NatureModal (modal, modal): placeholder until its screen task builds it.
 * @returns {React.ReactElement} A React element.
 */
const NatureModalScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View
      style={styles.screen}
      testID="screen.NatureModal"
      accessibilityLabel={Strings.Routes.natureModal}
    >
      <View style={styles.panel}>
        <Text variant="heading20">{Strings.Routes.natureModal}</Text>
      </View>
    </View>
  );
};

export default NatureModalScreen;
NatureModalScreen.displayName = 'NatureModalScreen';
