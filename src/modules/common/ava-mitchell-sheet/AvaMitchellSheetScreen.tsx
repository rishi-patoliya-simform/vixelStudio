import React from 'react';
import { View } from 'react-native';
import { Text } from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import styleSheet from './AvaMitchellSheetStyles';

/**
 * AvaMitchellSheet (sheet, modal): placeholder until its screen task builds it.
 * @returns {React.ReactElement} A React element.
 */
const AvaMitchellSheetScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View
      style={styles.screen}
      testID="screen.AvaMitchellSheet"
      accessibilityLabel={Strings.Routes.avaMitchellSheet}
    >
      <View style={styles.panel}>
        <Text variant="heading20">{Strings.Routes.avaMitchellSheet}</Text>
      </View>
    </View>
  );
};

export default AvaMitchellSheetScreen;
AvaMitchellSheetScreen.displayName = 'AvaMitchellSheetScreen';
