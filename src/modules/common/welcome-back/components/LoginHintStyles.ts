import { StyleSheet } from 'react-native';
import { Colors, radii, scale, spacing, type ThemeMode } from '../../../../theme';

/**
 * Styles of the hint card.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    card: {
      backgroundColor: Colors[theme]?.surface,
      borderRadius: radii.r16,
      marginTop: spacing.s20,
      paddingHorizontal: spacing.s14,
      paddingVertical: spacing.s12
    },
    text: {
      lineHeight: scale(18.85, true)
    }
  });

export default styles;
