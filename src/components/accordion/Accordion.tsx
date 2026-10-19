import React, { useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Icon } from '../icon';
import { Pressable } from '../pressable';
import { Text } from '../text';
import styleSheet from './AccordionStyles';
import type { AccordionProps } from './AccordionTypes';

/**
 * Accordion: rows with a bold title and a chevron; each row with a body expands and collapses on its own.
 * @param {AccordionProps} props - Items, initially expanded ids, style and test id.
 * @returns {React.ReactElement} A React Element.
 */
const Accordion = ({
  items,
  defaultExpandedIds = [],
  style,
  testID = 'accordion'
}: AccordionProps): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const [expandedIds, setExpandedIds] = useState<string[]>(defaultExpandedIds);

  /**
   * Toggle one row open or closed.
   * @param {string} id - The row id.
   */
  const toggle = (id: string) => {
    setExpandedIds((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id]
    );
  };

  return (
    <View style={[styles.container, style]} testID={testID}>
      {items.map((item) => {
        const expandable = Boolean(item.body);
        const expanded = expandable && expandedIds.includes(item.id);
        return (
          <View key={item.id} style={styles.item}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={expandable ? { expanded } : undefined}
              disabled={!expandable}
              style={styles.header}
              testID={`${testID}.${item.id}`}
              onPress={() => toggle(item.id)}
            >
              <Text variant="label16Bold">{item.title}</Text>
              {expandable ? (
                <View style={expanded ? styles.chevronOpen : undefined}>
                  <Icon name="chevronDown" size={18} />
                </View>
              ) : null}
            </Pressable>
            {expanded ? (
              <View style={styles.body} testID={`${testID}.${item.id}.body`}>
                <Text color="textSecondary" variant="body145Relaxed">
                  {item.body}
                </Text>
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
};

export default Accordion;
