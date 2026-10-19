import React from 'react';
import { useTheme } from '../../hooks';
import { Pressable } from '../pressable';
import { ScrollView } from '../scroll-view';
import { Text } from '../text';
import styleSheet from './ChipsStyles';
import type { ChipsProps } from './ChipsTypes';

/**
 * Horizontally scrolling single-select filter chips.
 * @param {ChipsProps} props - The chips, the selected id and the select handler.
 * @returns {React.ReactElement} A React Element.
 */
const Chips = ({ items, selectedId, onSelect, testID }: ChipsProps) => {
  const { styles } = useTheme(styleSheet);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      testID={testID}
    >
      {items.map((item) => {
        const selected = item.id === selectedId;
        return (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityLabel={item.label}
            accessibilityState={{ selected }}
            style={[styles.chip, selected && styles.chipSelected]}
            testID={testID ? `${testID}.${item.id}` : undefined}
            onPress={() => onSelect(item.id)}
          >
            <Text variant="label14Semi" color={selected ? 'background' : 'textSecondary'}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

export default Chips;
