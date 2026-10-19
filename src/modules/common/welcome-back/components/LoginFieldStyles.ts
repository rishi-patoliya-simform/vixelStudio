import { StyleSheet } from 'react-native';
import { Colors, radii, scale, spacing, type ThemeMode } from '../../../../theme';

/**
 * Styles of the labelled field.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    error: {
      fontSize: scale(12.5, true),
      marginTop: spacing.s6
    },
    field: {
      marginBottom: spacing.s16
    },
    input: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: radii.r16,
      boxShadow: `${Colors[theme]?.border} 0px 0px 0px 1.5px inset`,
      flexDirection: 'row',
      gap: spacing.s10,
      height: scale(52),
      paddingHorizontal: spacing.s14
    },
    inputError: {
      boxShadow: `${Colors[theme]?.danger} 0px 0px 0px 2px inset, ${Colors[theme]?.dangerSoft} 0px 0px 0px 4px`
    },
    inputFocused: {
      boxShadow: `${Colors[theme]?.primary} 0px 0px 0px 2px inset, ${Colors[theme]?.primarySoft} 0px 0px 0px 4px`
    },
    label: {
      marginBottom: spacing.s7
    },
    text: {
      flex: 1,
      fontSize: scale(16, true),
      height: '100%',
      minWidth: 0,
      paddingHorizontal: spacing.s2,
      paddingVertical: spacing.s1
    }
  });

export default styles;
