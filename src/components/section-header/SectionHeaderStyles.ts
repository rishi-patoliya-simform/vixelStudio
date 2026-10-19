import { StyleSheet } from 'react-native';
import { spacing, type ThemeMode } from '../../theme';

/**
 * Create the style sheet of the SectionHeader component for the given theme.
 * @param {ThemeMode} _theme - The theme to create the style sheet for.
 * @returns A style sheet that can be injected into the component.
 */
const styles = (_theme: ThemeMode) =>
  StyleSheet.create({
    container: {
      alignItems: 'baseline',
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingBottom: spacing.s10,
      paddingHorizontal: spacing.s20,
      paddingTop: spacing.s14
    }
  });

export default styles;
