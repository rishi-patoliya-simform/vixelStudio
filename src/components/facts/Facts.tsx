import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Text } from '../text';
import styleSheet from './FactsStyles';
import type { FactsProps } from './FactsTypes';

/**
 * Facts grid: label/value tiles in two columns (e.g. duration and group size of an experience).
 * @param {FactsProps} props - Items, style and test id.
 * @returns {React.ReactElement} A React Element.
 */
const Facts = ({ items, style, testID }: FactsProps): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={[styles.container, style]} testID={testID}>
      {items.map((item, index) => (
        <View key={item.label} style={styles.cell}>
          <View
            accessible
            accessibilityLabel={`${item.label}: ${item.value}`}
            style={styles.tile}
            testID={testID ? `${testID}.${index}` : undefined}
          >
            <Text color="textMuted" variant="caption12Semi">
              {item.label}
            </Text>
            <Text color="textPrimary" variant="label14Bold">
              {item.value}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
};

export default Facts;
