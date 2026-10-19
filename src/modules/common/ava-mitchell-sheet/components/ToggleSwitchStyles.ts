import { StyleSheet } from 'react-native';
import { Colors, radii, scale, Shadows, spacing, type ThemeMode } from '../../../../theme';

/**
 * Styles of the switch.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    knob: {
      backgroundColor: Colors[theme]?.surface,
      borderRadius: radii.full,
      height: scale(24),
      left: spacing.s3,
      position: 'absolute',
      top: spacing.s3,
      width: scale(24),
      ...Shadows(theme).s5
    },
    track: {
      borderRadius: radii.r15,
      height: scale(30),
      width: scale(50)
    },
    trackOff: {
      backgroundColor: Colors[theme]?.surface2
    },
    trackOn: {
      backgroundColor: Colors[theme]?.primary
    }
  });

export default styles;
