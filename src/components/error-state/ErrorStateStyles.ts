import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, radii, scale, spacing, type ThemeMode } from '../../theme';

/**
 * ErrorState styles.
 * @param {ThemeMode} theme - Current theme mode.
 * @returns {Object} Style sheet.
 */
const styleSheet = (theme: ThemeMode) =>
  StyleSheet.create({
    ...ApplicationStyles(theme),
    action: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.primary,
      borderRadius: radii.full,
      height: scale(44),
      justifyContent: 'center',
      marginTop: spacing.s16,
      paddingHorizontal: spacing.s22
    },
    container: {
      alignItems: 'center',
      flex: 1,
      justifyContent: 'center',
      padding: spacing.s24
    },
    iconWrap: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.primarySoft,
      borderRadius: radii.full,
      height: scale(56),
      justifyContent: 'center',
      marginBottom: spacing.s14,
      width: scale(56)
    },
    message: { marginTop: spacing.s6, textAlign: 'center' }
  });

export default styleSheet;
