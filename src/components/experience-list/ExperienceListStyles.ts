import { StyleSheet } from 'react-native';
import { Colors, radii, scale, Shadows, spacing, type ThemeMode } from '../../theme';

/**
 * Style sheet of the experience list and its cards.
 * @param {ThemeMode} theme - The current theme mode.
 * @returns {StyleSheet} The styles.
 */
const styleSheet = (theme: ThemeMode) =>
  StyleSheet.create({
    body: {
      flex: 1,
      gap: spacing.s4,
      minWidth: 0,
      paddingVertical: spacing.s4
    },
    card: {
      backgroundColor: Colors[theme]?.surface,
      borderRadius: radii.r22,
      flexDirection: 'row',
      gap: spacing.s14,
      padding: spacing.s10,
      ...Shadows(theme).sh
    },
    list: {
      gap: spacing.s12,
      paddingBottom: spacing.s24,
      paddingHorizontal: spacing.s20
    },
    meta: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 'auto'
    },
    thumb: {
      alignItems: 'center',
      borderRadius: radii.r16,
      height: scale(92),
      justifyContent: 'center',
      width: scale(92)
    }
  });

export default styleSheet;
