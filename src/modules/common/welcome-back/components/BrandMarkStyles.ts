import { StyleSheet } from 'react-native';
import { Colors, radii, scale, spacing, type ThemeMode } from '../../../../theme';

/**
 * Styles of the brand row.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    mark: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.primary,
      borderRadius: radii.r11,
      height: scale(34),
      justifyContent: 'center',
      width: scale(34)
    },
    row: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: spacing.s10,
      marginBottom: spacing.s36
    }
  });

export default styles;
