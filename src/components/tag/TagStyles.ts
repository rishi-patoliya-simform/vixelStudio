import { StyleSheet } from 'react-native';
import { Colors, radii, scale, spacing, type ThemeMode } from '../../theme';

/**
 * Style sheet of the Tag pill.
 * @param {ThemeMode} theme - The current theme mode.
 * @returns {StyleSheet} The styles.
 */
const styleSheet = (theme: ThemeMode) =>
  StyleSheet.create({
    tag: {
      alignItems: 'center',
      alignSelf: 'flex-start',
      backgroundColor: Colors[theme]?.primarySoft,
      borderRadius: radii.full,
      flexDirection: 'row',
      height: scale(28),
      paddingHorizontal: spacing.s11
    }
  });

export default styleSheet;
