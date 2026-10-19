import { StyleSheet } from 'react-native';
import { Colors, radii, scale, Shadows, spacing, type ThemeMode } from '../../../../theme';

/**
 * Styles of the log out button.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    button: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: radii.full,
      flexDirection: 'row',
      gap: spacing.s8,
      height: scale(52),
      justifyContent: 'center',
      paddingHorizontal: spacing.s22,
      ...Shadows(theme).s1
    },
    container: {
      marginTop: spacing.s24,
      paddingHorizontal: spacing.s20
    }
  });

export default styles;
