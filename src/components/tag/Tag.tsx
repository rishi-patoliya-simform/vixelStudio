import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Text } from '../text';
import styleSheet from './TagStyles';
import type { TagProps } from './TagTypes';

/**
 * Small read-only pill label (category tag).
 * @param {TagProps} props - The label, style and test id.
 * @returns {React.ReactElement} A React Element.
 */
const Tag = ({ label, style, testID }: TagProps): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={[styles.tag, style]} testID={testID}>
      <Text color="primary" variant="caption125Bold">
        {label}
      </Text>
    </View>
  );
};

export default Tag;
