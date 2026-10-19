import { StyleSheet } from 'react-native';
import { Colors, Shadows, scale, spacing, radii, type ThemeMode } from '../../theme';

/**
 * Themed styles of the Tabbar.
 * @param {ThemeMode} theme - The current theme mode.
 * @returns {StyleSheet} The styles.
 */
const styleSheet = (theme: ThemeMode) =>
  StyleSheet.create({
    bar: {
      backgroundColor: Colors[theme]?.surface,
      bottom: 0,
      flexDirection: 'row',
      left: 0,
      paddingHorizontal: spacing.s10,
      paddingTop: spacing.s6,
      position: 'absolute',
      right: 0,
      ...(theme === 'dark' ? Shadows(theme).s6 : Shadows(theme).s4)
    },
    pill: {
      alignItems: 'center',
      borderRadius: radii.r15,
      height: scale(30),
      justifyContent: 'center',
      width: scale(52)
    },
    pillActive: {
      backgroundColor: Colors[theme]?.primarySoft
    },
    tab: {
      alignItems: 'center',
      flexBasis: 0,
      flexGrow: 1,
      gap: spacing.s3,
      height: scale(54),
      justifyContent: 'center'
    }
  });

export default styleSheet;
