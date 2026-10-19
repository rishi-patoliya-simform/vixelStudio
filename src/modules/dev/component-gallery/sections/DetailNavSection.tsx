import React from 'react';
import { StyleSheet, View } from 'react-native';
import { DetailNav, Text } from '../../../../components';
import { scale } from '../../../../theme';

/**
 * Gallery section of the DetailNav component: the default bar and the active (saved) heart, filled and in the danger color.
 * @returns {React.ReactElement} A React element.
 */
/** Gallery-only styles. */
const styles = StyleSheet.create({ frame: { height: scale(110) } });

const DetailNavSection = (): React.ReactElement => (
  <View>
    <Text variant="heading20">DetailNav</Text>
    <View style={styles.frame}>
      <DetailNav
        actionAccessibilityLabel="Favorite"
        backAccessibilityLabel="Back"
        testID="gallery.detailNav.default"
        onActionPress={() => undefined}
        onBackPress={() => undefined}
      />
    </View>
    <View style={styles.frame}>
      <DetailNav
        isActive
        actionAccessibilityLabel="Saved"
        actionTestID="gallery.detailNav.save"
        backAccessibilityLabel="Back"
        testID="gallery.detailNav.saved"
        onActionPress={() => undefined}
        onBackPress={() => undefined}
      />
    </View>
  </View>
);

export default DetailNavSection;
