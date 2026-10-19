import { StyleSheet } from 'react-native';
import { Colors, radii, scale, spacing, type ThemeMode } from '../../../theme';

/**
 * Styles of the WelcomeBack screen.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    content: {
      flexGrow: 1,
      paddingBottom: spacing.s24,
      // the mockup's 74 px top padding sits under a 46 px status bar: the safe-area inset replaces it
      paddingHorizontal: spacing.s20,
      paddingTop: scale(28)
    },
    eye: {
      alignItems: 'center',
      borderRadius: radii.full,
      height: scale(32),
      justifyContent: 'center',
      width: scale(32)
    },
    screen: {
      backgroundColor: Colors[theme]?.background,
      flex: 1
    },
    subtitle: {
      lineHeight: scale(24, true),
      marginBottom: spacing.s28
    },
    title: {
      marginBottom: spacing.s10
    }
  });

export default styles;
