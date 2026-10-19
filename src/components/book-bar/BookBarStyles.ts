import { StyleSheet } from 'react-native';
import { Borders, Colors, radii, scale, spacing, type ThemeMode } from '../../theme';

/**
 * Styles of the BookBar.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    bar: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      flexDirection: 'row',
      gap: spacing.s12,
      justifyContent: 'space-between',
      paddingBottom: spacing.s12,
      paddingHorizontal: spacing.s20,
      paddingTop: spacing.s12,
      ...Borders.top(theme)
    },
    button: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.primary,
      borderRadius: radii.full,
      height: scale(52),
      justifyContent: 'center',
      paddingHorizontal: scale(22)
    }
  });

export default styles;
