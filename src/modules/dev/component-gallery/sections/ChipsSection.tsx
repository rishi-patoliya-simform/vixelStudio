import React, { useState } from 'react';
import { View } from 'react-native';
import { Chips, Text } from '../../../../components';
import type { ChipItem } from '../../../../components';

const ITEMS: ChipItem[] = [
  { id: 'all', label: 'All' },
  { id: 'adventure', label: 'Adventure' },
  { id: 'food', label: 'Food' },
  { id: 'nature', label: 'Nature' },
  { id: 'wellness', label: 'Wellness' }
];

/**
 * Gallery section for Chips: the mockup's row with "Adventure" selected, and an interactive one.
 * @returns {React.ReactElement} A React element.
 */
const ChipsSection = (): React.ReactElement => {
  const [selected, setSelected] = useState('all');

  return (
    <View>
      <Text variant="heading20">Chips</Text>
      <Chips
        items={ITEMS}
        selectedId="adventure"
        testID="gallery.chips.static"
        onSelect={() => undefined}
      />
      <Chips items={ITEMS} selectedId={selected} testID="gallery.chips" onSelect={setSelected} />
    </View>
  );
};

export default ChipsSection;
