import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Icon } from '../icon';
import { Pressable } from '../pressable';
import { Text } from '../text';
import styleSheet from './ErrorStateStyles';
import type { ErrorStateProps } from './ErrorStateTypes';

/**
 * Shared full-screen error state: used only when nothing can be shown. Announced to screen readers.
 * @param {ErrorStateProps} props - Texts, icon and retry action.
 * @returns {React.ReactElement} A React Element.
 */
const ErrorState = ({
  title,
  message,
  icon = 'bell',
  actionLabel,
  onAction,
  testID
}: ErrorStateProps) => {
  const { styles } = useTheme(styleSheet);
  return (
    <View style={styles.container} testID={testID} accessibilityLiveRegion="polite">
      <View style={styles.iconWrap}>
        <Icon name={icon} size={24} color="danger" />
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

export default ErrorState;
