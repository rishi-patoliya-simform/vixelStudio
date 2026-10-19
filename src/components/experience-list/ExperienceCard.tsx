import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme';
import { LinearGradient } from '../linear-gradient';
import { Pressable } from '../pressable';
import { Text } from '../text';
import styleSheet from './ExperienceListStyles';
import type { ExperienceCardProps } from './ExperienceListTypes';

/**
 * One experience row: gradient emoji thumbnail, title, place, rating and price.
 * @param {ExperienceCardProps} props - The experience, press handler and testID.
 * @returns {React.ReactElement} A React Element.
 */
const ExperienceCard = ({ item, onPress, testID }: ExperienceCardProps): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const { id, emoji, title, location, rating, note, price, gradient, accessibilityLabel } = item;
  const ratingText = [rating, note].filter(Boolean).join(' · ');

  return (
    <Pressable
      accessibilityLabel={
        accessibilityLabel ?? [title, location, ratingText, price].filter(Boolean).join(', ')
      }
      accessibilityRole="button"
      // motion: mockup .card:active scale(.985)
      pressScale={0.985}
      style={styles.card}
      testID={testID}
      onPress={() => onPress?.(id)}
    >
      <LinearGradient
        // 150deg approximated top-left to bottom-right
        colors={[Colors.light[gradient[0]], Colors.light[gradient[1]]]}
        end={{ x: 0.75, y: 1 }}
        start={{ x: 0.25, y: 0 }}
        style={styles.thumb}
      >
        <Text variant="emoji34" importantForAccessibility="no">
          {emoji}
        </Text>
      </LinearGradient>
      <View style={styles.body}>
        <Text variant="label15BoldSnug">{title}</Text>
        {location ? (
          <Text color="textSecondary" variant="body13">
            {location}
          </Text>
        ) : null}
        {rating || price ? (
          <View style={styles.meta}>
            <Text color="textSecondary" variant="body13">
              <Text color="sun" variant="body13">
                {'★ '}
              </Text>
              {ratingText}
            </Text>
            {price ? <Text variant="label15Bold">{price}</Text> : null}
          </View>
        ) : null}
      </View>
    </Pressable>
  );
};

export default ExperienceCard;
