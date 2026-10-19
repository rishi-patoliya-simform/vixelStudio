import React from 'react';
import { View } from 'react-native';
import { Icon, Text } from '../../../../components';
import { Strings } from '../../../../constants';
import { useTheme } from '../../../../hooks';
import styleSheet from './BrandMarkStyles';

/**
 * The Roam brand row: the compass mark and the app name.
 * @returns {React.ReactElement} A React element.
 */
const BrandMark: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={styles.row} accessibilityRole="header">
      <View style={styles.mark}>
        <Icon name="compass" size={20} color="onPrimary" />
      </View>
      <Text variant="heading22">{Strings.WelcomeBack.brand}</Text>
    </View>
  );
};

export default BrandMark;
BrandMark.displayName = 'BrandMark';
