import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Icon } from '../icon';
import { Pressable } from '../pressable';
import { Text } from '../text';
import styleSheet from './EmptyStateStyles';
import type { EmptyStateProps } from './EmptyStateTypes';

/**
 * Shared empty state: nothing to show yet. Screens pass texts and an icon, never build their own.
 * @param {EmptyStateProps} props - Texts, icon and optional action.
 * @returns {React.ReactElement} A React Element.
 */
const EmptyState = ({
  title,
  message,
  icon = 'search',
  actionLabel,
  onAction,
  testID
}: EmptyStateProps) => {
  const { styles } = useTheme(styleSheet);
  return (
    <View style={styles.container} testID={testID}>
      <View style={styles.iconWrap}>
        <Icon name={icon} size={24} color="primary" />
      </View>
      <Text variant="heading20" style={styles.message}>
        {title}
      </Text>
      {message ? (
        <Text variant="body145Relaxed" color="textSecondary" style={styles.message}>
          {message}
        </Text>
      ) : null}
      {onAction && actionLabel ? (
        <Pressable style={styles.action} pressScale={0.97} onPress={onAction}>
          <Text variant="button" color="onPrimary">
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

export default EmptyState;
