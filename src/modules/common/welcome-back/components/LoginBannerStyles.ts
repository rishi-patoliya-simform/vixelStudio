import { StyleSheet } from 'react-native';
import { Colors, radii, spacing, type ThemeMode } from '../../../../theme';

/**
 * Styles of the login error banner.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    banner: {
      backgroundColor: Colors[theme]?.dangerSoft,
      borderRadius: radii.r16,
      marginBottom: spacing.s16,
      paddingHorizontal: spacing.s14,
      paddingVertical: spacing.s12
    }
  });

export default styles;
