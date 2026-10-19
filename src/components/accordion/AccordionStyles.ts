import { StyleSheet } from 'react-native';
import { Borders, spacing, type ThemeMode } from '../../theme';

/**
 * Create the style sheet of the Accordion component for the given theme.
 * @param {ThemeMode} theme - The theme to create the style sheet for.
 * @returns A style sheet that can be injected into the component.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    body: {
      paddingBottom: spacing.s16
    },
    chevronOpen: {
      transform: [{ rotate: '180deg' }]
    },
    container: {
      marginTop: spacing.s20,
      ...Borders.top(theme, 'subtle')
    },
    header: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: spacing.s16
    },
    item: {
      ...Borders.bottom(theme, 'subtle')
    }
  });

export default styles;
