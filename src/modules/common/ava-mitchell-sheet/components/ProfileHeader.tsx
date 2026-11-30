import React from 'react';
import { View } from 'react-native';
import { LinearGradient, Text } from '../../../../components';
import { Strings } from '../../../../constants';
import { useTheme } from '../../../../hooks';
import { Colors } from '../../../../theme';
import styleSheet from './ProfileHeaderStyles';

/**
 * Top of the profile screen: the gradient initials avatar, the name and the email.
 * @returns {React.ReactElement} A React element.
 */
const ProfileHeader: React.FC = (): React.ReactElement => {
  const { styles, theme } = useTheme(styleSheet);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors[theme]?.primary, Colors[theme]?.gradientTealLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.avatar}
      >
        <Text variant="numeral30" color="surface">
          {Strings.AvaMitchell.initials}
        </Text>
      </LinearGradient>
      <Text variant="heading25" accessibilityRole="header">
        {Strings.AvaMitchell.name}
      </Text>
      <Text variant="body16" color="textSecondary" style={styles.email}>
        {Strings.AvaMitchell.email}
      </Text>
    </View>
  );
};

export default ProfileHeader;
ProfileHeader.displayName = 'ProfileHeader';
