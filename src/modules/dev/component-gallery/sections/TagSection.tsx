import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Tag, Text } from '../../../../components';
import { scale } from '../../../../theme';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: scale(8),
    paddingTop: scale(12)
  }
});

/**
 * Gallery section for Tag: the mockup's category tags.
 * @returns {React.ReactElement} A React element.
 */
const TagSection = (): React.ReactElement => (
  <View>
    <Text variant="heading20">Tag</Text>
    <View style={styles.row}>
      <Tag label="Nature" testID="gallery.tag.nature" />
      <Tag label="Adventure" testID="gallery.tag.adventure" />
      <Tag label="Wellness" testID="gallery.tag.wellness" />
    </View>
  </View>
);

export default TagSection;
