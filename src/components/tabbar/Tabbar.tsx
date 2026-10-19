import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks';
import { spacing } from '../../theme';
import { Icon } from '../icon';
import { Pressable } from '../pressable';
import { Text } from '../text';
import styleSheet from './TabbarStyles';
import type { TabbarProps } from './TabbarTypes';

/**
 * Bottom tab bar: icon pill plus label per tab, the selected tab gets the soft primary pill.
 * Presentational only: the screen owns the selected key.
 * @param {TabbarProps} props - Tabs, selected key and change handler.
 * @returns {React.ReactElement} A React Element.
 */
const Tabbar = ({ tabs, activeKey, onChange, style, testID = 'tabbar' }: TabbarProps) => {
  const { styles } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.bar, { paddingBottom: spacing.s4 + insets.bottom }, style]}
      accessibilityRole="tablist"
      testID={testID}
    >
      {tabs.map((tab) => {
        const active = tab.key === activeKey;
        return (
          <Pressable
            key={tab.key}
            style={styles.tab}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: active }}
            testID={tab.testID ?? `${testID}.${tab.key}`}
            onPress={() => onChange?.(tab.key)}
          >
            <View style={[styles.pill, active && styles.pillActive]}>
              <Icon name={tab.icon} size={20} color={active ? 'primary' : 'textMuted'} />
            </View>
            <Text variant="caption11Bold" color={active ? 'textPrimary' : 'textMuted'}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default Tabbar;
