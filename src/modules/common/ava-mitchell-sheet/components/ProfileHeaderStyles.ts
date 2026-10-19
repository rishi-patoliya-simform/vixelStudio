import { StyleSheet } from 'react-native';
import { radii, scale, spacing, type ThemeMode } from '../../../../theme';

/**
 * Styles of the profile header.
 * @param {ThemeMode} _theme - the theme (unused: colors come from the Text tokens).
 * @returns {StyleSheet} the styles.
 */
const styles = (_theme: ThemeMode) =>
  StyleSheet.create({
    avatar: {
      alignItems: 'center',
      borderRadius: radii.full,
      height: scale(88),
      justifyContent: 'center',
      marginBottom: spacing.s12,
      width: scale(88)
    },
    container: {
      alignItems: 'center',
      // the mockup's 74 px top padding sits under a 46 px status bar the sheet does not have: 28 px
      paddingBottom: spacing.s8,
      paddingHorizontal: spacing.s20,
      paddingTop: spacing.s28
    },
    email: {
      marginTop: spacing.s4
    }
  });

export default styles;
