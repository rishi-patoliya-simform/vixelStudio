import React from 'react';
import { View } from 'react-native';
import { Hero, Text } from '../../../../components';

/**
 * Gallery section of the Hero component: the mockup's ice cover and two other gradient pairs.
 * @returns {React.ReactElement} A React element.
 */
const HeroSection = (): React.ReactElement => (
  <View>
    <Text variant="heading20">Hero</Text>
    <Hero
      accessibilityLabel="Ice cover"
      colors={['gradientAqua', 'gradientTealDeep']}
      emoji="🧊"
      testID="gallery.hero.ice"
    />
    <Hero colors={['gradientAmber', 'gradientRust']} emoji="🌶️" testID="gallery.hero.spice" />
    <Hero colors={['gradientSky', 'gradientBlue']} emoji="🏔️" testID="gallery.hero.mountain" />
  </View>
);

export default HeroSection;
