import React from 'react';
import { View } from 'react-native';
import { Facts, Text } from '../../../../components';

const items = [
  { label: 'Duration', value: '3 hours' },
  { label: 'Group size', value: 'Up to 10' }
];

/**
 * Gallery section of the Facts component: the two-tile grid with the mockup's texts.
 * @returns {React.ReactElement} A React element.
 */
const FactsSection = (): React.ReactElement => (
  <View>
    <Text variant="heading20">Facts</Text>
    <Facts items={items} testID="gallery.facts" />
  </View>
);

export default FactsSection;
