import { StyleSheet } from 'react-native';
import { Colors, radii, scale, Shadows, spacing, type ThemeMode } from '../../theme';

/**
 * Create the style sheet of the DetailNav component for the given theme.
 * @param {ThemeMode} theme - The theme to create the style sheet for.
 * @returns A style sheet that can be injected into the component.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    button: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.glass,
      borderRadius: radii.full,
      height: scale(44),
      justifyContent: 'center',
      width: scale(44),
      ...Shadows(theme).s3
    },
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      left: 0,
      paddingHorizontal: spacing.s14,
      position: 'absolute',
      right: 0,
      top: 0,
      zIndex: 5
    }
  });

export default styles;
