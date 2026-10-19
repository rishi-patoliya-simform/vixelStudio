import { StyleSheet } from 'react-native';
import { Colors, radii, scale, spacing, type ThemeMode } from '../../../../theme';

/**
 * Styles of the log in button.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    button: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.primary,
      borderRadius: radii.full,
      flexDirection: 'row',
      gap: spacing.s8,
      height: scale(52),
      justifyContent: 'center',
      paddingHorizontal: spacing.s22,
      width: '100%'
    },
    disabled: {
      opacity: 0.4
    }
  });

export default styles;
