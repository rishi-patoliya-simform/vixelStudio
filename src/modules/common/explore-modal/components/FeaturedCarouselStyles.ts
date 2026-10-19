import { StyleSheet } from 'react-native';
import { Colors, radii, scale, spacing, type ThemeMode } from '../../../../theme';

/**
 * Styles of the featured carousel.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    card: {
      borderRadius: radii.r24,
      height: scale(168),
      overflow: 'hidden'
    },
    content: {
      paddingHorizontal: spacing.s20
    },
    dot: {
      backgroundColor: Colors[theme]?.border,
      borderRadius: radii.r4,
      height: scale(7),
      width: scale(7)
    },
    dotActive: {
      backgroundColor: Colors[theme]?.textPrimary,
      width: scale(20)
    },
    dots: {
      flexDirection: 'row',
      gap: spacing.s6,
      justifyContent: 'center',
      marginBottom: spacing.s6,
      marginTop: spacing.s10
    },
    emoji: {
      position: 'absolute',
      right: spacing.s20,
      top: spacing.s14
    },
    fill: {
      ...StyleSheet.absoluteFillObject
    },
    separator: {
      width: spacing.s12
    },
    texts: {
      bottom: spacing.s14,
      gap: spacing.s2,
      left: spacing.s16,
      position: 'absolute',
      right: spacing.s16
    },
    title: {
      lineHeight: scale(23, true)
    }
  });

export default styles;
