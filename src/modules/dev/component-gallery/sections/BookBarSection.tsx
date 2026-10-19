import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BookBar, Text } from '../../../../components';
import { spacing } from '../../../../theme';

/** Gallery-only styles. */
const styles = StyleSheet.create({ gap: { gap: spacing.s12 } });

/**
 * Gallery section of the BookBar component: the bar with a price and the Book now button.
 * @returns {React.ReactElement} A React element.
 */
const BookBarSection = (): React.ReactElement => (
  <View style={styles.gap}>
    <Text variant="heading20">BookBar</Text>
    <BookBar price="$132" testID="gallery.bookBar" onBookPress={() => undefined} />
  </View>
);

export default BookBarSection;
