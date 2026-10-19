import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, radii, spacing, type ThemeMode } from '../../../theme';

/**
 * Styles of the component gallery (dev only).
 * @param {ThemeMode} theme - Current theme mode.
 * @returns {Object} Style sheet.
 */
const styleSheet = (theme: ThemeMode) =>
  StyleSheet.create({
    ...ApplicationStyles(theme),
    box: {
      backgroundColor: Colors[theme]?.surface,
      borderRadius: radii.r16,
      height: 200,
      marginTop: spacing.s8,
      overflow: 'hidden'
    },
    content: { padding: spacing.s16, paddingBottom: spacing.s56 },
    row: { alignItems: 'center', flexDirection: 'row', gap: spacing.s12, marginTop: spacing.s8 },
    screen: { backgroundColor: Colors[theme]?.background, flex: 1 },
    secondLine: { marginTop: spacing.s6 },
    section: { marginTop: spacing.s24 }
  });

export default styleSheet;
