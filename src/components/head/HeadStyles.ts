import { StyleSheet } from 'react-native';
import { Colors, radii, scale, spacing, type ThemeMode } from '../../theme';

/**
 * Create the style sheet of the Head component for the given theme.
 * @param {ThemeMode} theme - The theme to create the style sheet for.
 * @returns A style sheet that can be injected into the component.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    avatar: {
      alignItems: 'center',
      borderRadius: radii.full,
      height: scale(42),
      justifyContent: 'center',
      overflow: 'hidden',
      width: scale(42)
    },
    container: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.background,
      flexDirection: 'row',
      gap: spacing.s12,
      paddingBottom: spacing.s12,
      paddingHorizontal: spacing.s20,
      paddingTop: spacing.s56
    },
    titleWrapper: {
      flexGrow: 1,
      flexShrink: 1
    }
  });

export default styles;
