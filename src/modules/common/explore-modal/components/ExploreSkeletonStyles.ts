import { StyleSheet } from 'react-native';
import { spacing } from '../../../../theme';

/**
 * Styles of the explore skeleton (same paddings as the loaded carousel and list).
 * @returns {StyleSheet} the styles.
 */
const styles = StyleSheet.create({
  feature: {
    paddingBottom: spacing.s23,
    paddingHorizontal: spacing.s20
  },
  list: {
    gap: spacing.s12,
    paddingBottom: spacing.s24,
    paddingHorizontal: spacing.s20
  }
});

export default styles;
