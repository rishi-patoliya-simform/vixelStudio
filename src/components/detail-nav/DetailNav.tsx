import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks';
import { scale } from '../../theme';
import { Icon } from '../icon';
import { Pressable } from '../pressable';
import styleSheet from './DetailNavStyles';
import type { DetailNavProps } from './DetailNavTypes';

/**
 * Floating navigation bar over a detail screen: glass back button and glass action button.
 * Presentational only: the screen owns the callbacks.
 * @param {DetailNavProps} props - Handlers, action icon and labels.
 * @returns {React.ReactElement} A React Element.
 */
const DetailNav = ({
  onBackPress,
  onActionPress,
  actionIcon = 'heart',
  backAccessibilityLabel,
  actionAccessibilityLabel,
  style,
  testID = 'detail-nav'
}: DetailNavProps): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.container, { paddingTop: insets.top + scale(6) }, style]}
      pointerEvents="box-none"
      testID={testID}
    >
      <Pressable
        style={styles.button}
        accessibilityLabel={backAccessibilityLabel}
        hitSlop={4}
        testID={`${testID}.back`}
        onPress={onBackPress}
      >
        <Icon name="chevronLeft" size={20} />
      </Pressable>
      <Pressable
        style={styles.button}
        accessibilityLabel={actionAccessibilityLabel}
        hitSlop={4}
        testID={`${testID}.action`}
        onPress={onActionPress}
      >
        <Icon name={actionIcon} size={20} />
      </Pressable>
    </View>
  );
};

export default DetailNav;
