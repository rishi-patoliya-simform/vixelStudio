import { StyleSheet } from 'react-native';
import { Colors, radii, Shadows, spacing, type ThemeMode } from '../../../../theme';

/**
 * Styles of the profile menu card.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    card: {
      backgroundColor: Colors[theme]?.surface,
      borderRadius: radii.r22,
      marginHorizontal: spacing.s20,
      marginTop: spacing.s24,
      overflow: 'hidden',
      ...Shadows(theme).sh
    }
  });

export default styles;
