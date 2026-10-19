import { StyleSheet } from 'react-native';
import { Borders, Colors, radii, scale, spacing, type ThemeMode } from '../../../../theme';

/**
 * Styles of a menu row.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    iconTile: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.primarySoft,
      borderRadius: radii.r11,
      height: scale(36, true),
      justifyContent: 'center',
      width: scale(36, true)
    },
    row: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: scale(14, true),
      paddingHorizontal: spacing.s16,
      // not ceiled: three ceiled rows made the panel 8 pt taller than the mockup
      paddingVertical: scale(14, true)
    },
    texts: {
      flexGrow: 1,
      flexShrink: 1
    },
    topBorder: {
      ...Borders.top(theme, 'subtle')
    }
  });

export default styles;
