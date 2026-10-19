import React from 'react';
import { View } from 'react-native';
import { SectionHeader, Text } from '../../../../components';

/**
 * Gallery section of the SectionHeader component: with and without the secondary text.
 * @returns {React.ReactElement} A React element.
 */
const SectionHeaderSection = (): React.ReactElement => (
  <View>
    <Text variant="heading20">SectionHeader</Text>
    <SectionHeader meta="5 found" testID="gallery.sectionHeader.meta" title="All experiences" />
    <SectionHeader testID="gallery.sectionHeader.plain" title="All experiences" />
  </View>
);

export default SectionHeaderSection;
