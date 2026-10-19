import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme';
import { LinearGradient } from '../linear-gradient';
import { Pressable } from '../pressable';
import { Text } from '../text';
import styleSheet from './HeadStyles';
import type { HeadProps } from './HeadTypes';

/**
 * Screen header: the title on the left and a gradient avatar with initials on the right.
 * @param {HeadProps} props - Title, initials and optional avatar press handler.
 * @returns {React.ReactElement} A React Element.
 */
const Head = ({
  title,
  eyebrow,
  initials,
  onAvatarPress,
  avatarAccessibilityLabel,
  style,
  testID
}: HeadProps): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  const avatar = (
    <LinearGradient
      // 135deg: top-left to bottom-right
      colors={[Colors.light.primary, Colors.light.gradientTealLight]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.avatar}
    >
      <Text variant="label16Heavy" color="surface">
        {initials}
      </Text>
    </LinearGradient>
  );

  return (
    <View style={[styles.container, style]} testID={testID}>
      <View style={styles.titleWrapper}>
        {eyebrow ? (
          <Text variant="body13Semi" color="textSecondary" numberOfLines={1}>
            {eyebrow}
          </Text>
        ) : null}
        <Text variant="heading24" accessibilityRole="header" numberOfLines={1}>
          {title}
        </Text>
      </View>
      {onAvatarPress ? (
        <Pressable
          accessibilityLabel={avatarAccessibilityLabel ?? initials}
          hitSlop={4}
          testID={testID ? `${testID}.avatar` : undefined}
          onPress={onAvatarPress}
        >
          {avatar}
        </Pressable>
      ) : (
        <View testID={testID ? `${testID}.avatar` : undefined}>{avatar}</View>
      )}
    </View>
  );
};

export default Head;
