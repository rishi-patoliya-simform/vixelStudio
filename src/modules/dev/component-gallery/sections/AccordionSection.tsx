import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Accordion, Text } from '../../../../components';
import { spacing } from '../../../../theme';

/** Gallery-only styles. */
const styles = StyleSheet.create({ frame: { paddingHorizontal: spacing.s20 } });

const ITEMS = [
  {
    id: 'included',
    title: 'What’s included',
    body: 'Local guide, snacks and two drinks, all equipment and entry fees. Hotel pickup isn’t included.'
  },
  {
    id: 'meeting',
    title: 'Meeting point',
    // cspell:disable-next-line
    body: 'Main entrance of the Jökulsárlón visitor center. Look for the teal Roam flag.'
  },
  { id: 'cancellation', title: 'Cancellation policy' }
];

/**
 * Gallery section of the Accordion component: first row expanded, second collapsed, third without body.
 * @returns {React.ReactElement} A React element.
 */
const AccordionSection = (): React.ReactElement => (
  <View>
    <Text variant="heading20">Accordion</Text>
    <View style={styles.frame}>
      <Accordion defaultExpandedIds={['included']} items={ITEMS} testID="gallery.accordion" />
    </View>
  </View>
);

export default AccordionSection;
