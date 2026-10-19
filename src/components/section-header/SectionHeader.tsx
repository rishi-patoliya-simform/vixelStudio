import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Text } from '../text';
import styleSheet from './SectionHeaderStyles';
import type { SectionHeaderProps } from './SectionHeaderTypes';

/**
 * Section header: the title on the left and optional secondary text (e.g. a count) on the right.
 * @param {SectionHeaderProps} props - Title, optional meta text, style and test id.
 * @returns {React.ReactElement} A React Element.
 */
const SectionHeader = ({ title, meta, style, testID }: SectionHeaderProps): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={[styles.container, style]} testID={testID}>
      <Text
        accessibilityRole="header"
        testID={testID ? `${testID}.title` : undefined}
        variant="heading20"
      >
        {title}
      </Text>
      {meta ? (
        <Text color="textSecondary" testID={testID ? `${testID}.meta` : undefined} variant="body13">
          {meta}
        </Text>
      ) : null}
    </View>
  );
};

export default SectionHeader;
