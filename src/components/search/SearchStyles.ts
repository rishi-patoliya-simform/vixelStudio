import { StyleSheet } from 'react-native';
import { Colors, Shadows, radii, scale, spacing, type ThemeMode } from '../../theme';

/**
 * Themed styles of the Search row (field + filters button).
 * @param {ThemeMode} theme - Current theme mode.
 * @returns {Object} Style sheet.
 */
const styleSheet = (theme: ThemeMode) =>
  StyleSheet.create({
    field: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: radii.r16,
      flexDirection: 'row',
      flexGrow: 1,
      flexShrink: 1,
      gap: spacing.s10,
      height: scale(52),
      paddingHorizontal: spacing.s14,
      ...Shadows(theme).s1
    },
    fieldFocused: {
      boxShadow: `${Colors[theme]?.primary} 0px 0px 0px 2px inset, ${Colors[theme]?.primarySoft} 0px 0px 0px 4px`
    },
    filters: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: radii.r16,
      height: scale(52),
      justifyContent: 'center',
      width: scale(52),
      ...Shadows(theme).s1
    },
    input: {
      flex: 1,
      fontSize: scale(16, true),
      height: '100%',
      minWidth: 0,
      paddingHorizontal: spacing.s2,
      paddingVertical: spacing.s1
    },
    row: {
      flexDirection: 'row',
      gap: spacing.s8
    }
  });

export default styleSheet;
