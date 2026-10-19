import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import ExperienceCard from './ExperienceCard';
import styleSheet from './ExperienceListStyles';
import type { ExperienceListProps } from './ExperienceListTypes';

/**
 * Vertical column of experience cards (a screen's content list).
 * @param {ExperienceListProps} props - The items, press handler, style and testID prefix.
 * @returns {React.ReactElement} A React Element.
 */
const ExperienceList = ({
  items,
  onItemPress,
  style,
  testID
}: ExperienceListProps): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={[styles.list, style]} testID={testID}>
      {items.map((item) => (
        <ExperienceCard
          key={item.id}
          item={item}
          testID={item.testID ?? (testID ? `${testID}.${item.id}` : undefined)}
          onPress={onItemPress}
        />
      ))}
    </View>
  );
};

export default ExperienceList;
