import React from 'react';
import { View } from 'react-native';
import { Head, Text } from '../../../../components';

/**
 * Gallery section of the Head component: static avatar and pressable avatar.
 * @returns {React.ReactElement} A React element.
 */
const HeadSection = (): React.ReactElement => (
  <View>
    <Text variant="heading20">Head</Text>
    <Head title="Explore" initials="AM" testID="gallery.head.static" />
    <Head
      title="Explore"
      initials="AM"
      avatarAccessibilityLabel="Open profile"
      testID="gallery.head.pressable"
      onAvatarPress={() => undefined}
    />
  </View>
);

export default HeadSection;
