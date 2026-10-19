// cspell:ignore batur Batur Jökulsárlón Cliffside
import React from 'react';
import { View } from 'react-native';
import { ExperienceList, Text } from '../../../../components';
import type { ExperienceItem } from '../../../../components';

const ITEMS: ExperienceItem[] = [
  {
    id: 'batur',
    emoji: '🌋',
    title: 'Sunrise hike to Mount Batur',
    location: 'Bali, Indonesia',
    rating: '4.92',
    price: '$68',
    gradient: ['gradientPeach', 'gradientRust']
  },
  {
    id: 'kyoto',
    emoji: '🍢',
    title: 'Kyoto night food crawl',
    location: 'Kyoto, Japan',
    rating: '4.88',
    note: 'Saved',
    price: '$95',
    gradient: ['gradientRose', 'gradientMaroon']
  },
  {
    id: 'glacier',
    emoji: '🧊',
    title: 'Glacier lagoon kayaking',
    location: 'Jökulsárlón, Iceland',
    rating: '4.97',
    price: '$132',
    gradient: ['gradientAqua', 'gradientTealDeep']
  },
  {
    id: 'yoga',
    emoji: '🧘',
    title: 'Cliffside yoga and sound bath',
    gradient: ['gradientSky', 'gradientBlue']
  }
];

/**
 * Gallery section for ExperienceList: the mockup's four cards (rating, saved note, title only).
 * @returns {React.ReactElement} A React element.
 */
const ExperienceListSection = (): React.ReactElement => (
  <View>
    <Text variant="heading20">ExperienceList</Text>
    <ExperienceList items={ITEMS} testID="gallery.experienceList" />
  </View>
);

export default ExperienceListSection;
