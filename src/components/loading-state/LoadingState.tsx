import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme';
import { Spinner } from '../spinner';
import styleSheet from './LoadingStateStyles';
import type { LoadingStateProps } from './LoadingStateTypes';

/**
 * Shared centered loading indicator for first loads with no content-shaped skeleton.
 * @param {LoadingStateProps} props - Accessible label.
 * @returns {React.ReactElement} A React Element.
 */
const LoadingState = ({ label, testID }: LoadingStateProps) => {
  const { styles, theme } = useTheme(styleSheet);
  return (
    <View
      style={styles.container}
      testID={testID}
      accessibilityRole="progressbar"
      accessibilityLabel={label}
    >
      <Spinner color={Colors[theme]?.primary} />
    </View>
  );
};

export default LoadingState;
