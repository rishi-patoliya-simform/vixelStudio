import { StyleSheet } from 'react-native';
import { Borders, Colors, radii, scale, spacing, type ThemeMode } from '../../theme';

/**
 * Style sheet of the Chips row.
 * @param {ThemeMode} theme - The current theme mode.
 * @returns {StyleSheet} The styles.
 */
const styleSheet = (theme: ThemeMode) =>
  StyleSheet.create({
    chip: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: radii.full,
      height: scale(38),
      justifyContent: 'center',
      paddingHorizontal: spacing.s16,
      ...Borders.all(theme, 'subtle', 1.5)
    },
    chipSelected: {
      backgroundColor: Colors[theme]?.textPrimary,
      borderWidth: 0
    },
    content: {
      gap: spacing.s8,
      paddingBottom: spacing.s14,
      paddingHorizontal: spacing.s20
    }
  });

export default styleSheet;
