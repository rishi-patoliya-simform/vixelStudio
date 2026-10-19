import React from 'react';
import { View } from 'react-native';
import { Text } from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import styleSheet from './FoodModalStyles';

/**
 * FoodModal (modal, modal): placeholder until its screen task builds it.
 * @returns {React.ReactElement} A React element.
 */
const FoodModalScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View
      style={styles.screen}
      testID="screen.FoodModal"
      accessibilityLabel={Strings.Routes.foodModal}
    >
      <View style={styles.panel}>
        <Text variant="heading20">{Strings.Routes.foodModal}</Text>
      </View>
    </View>
  );
};

export default FoodModalScreen;
FoodModalScreen.displayName = 'FoodModalScreen';
