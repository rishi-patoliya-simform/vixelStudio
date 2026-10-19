import React from 'react';
import { View } from 'react-native';
import { SectionHeader, Skeleton } from '../../../../components';
import { Strings } from '../../../../constants';
import styles from './ExploreSkeletonStyles';

const LIST_PLACEHOLDERS = [0, 1, 2];

/**
 * Content-shaped loading state: a featured banner block, the real section title and three card blocks.
 * @returns {React.ReactElement} A React element.
 */
const ExploreSkeleton: React.FC = (): React.ReactElement => (
  <View accessibilityLabel={Strings.Explore.loading} accessibilityRole="progressbar">
    <View style={styles.feature}>
      <Skeleton height={168} radius={24} />
    </View>
    <SectionHeader title={Strings.Explore.sectionTitle} />
    <View style={styles.list}>
      {LIST_PLACEHOLDERS.map((key) => (
        <Skeleton key={key} height={112} radius={22} />
      ))}
    </View>
  </View>
);

export default ExploreSkeleton;
ExploreSkeleton.displayName = 'ExploreSkeleton';
