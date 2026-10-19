import { StyleSheet } from 'react-native';
import { Colors, radii, scale, Shadows, spacing, type ThemeMode } from '../../theme';

/**
 * Create the style sheet of the Facts component for the given theme.
 * @param {ThemeMode} theme - The theme to create the style sheet for.
 * @returns A style sheet that can be injected into the component.
 */
/** Half of the 10px gap between tiles: each cell pads by it and the grid pulls back by it. */
const half = scale(5);

const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    cell: {
      padding: half,
      width: '50%'
    },
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginHorizontal: spacing.s20 - half,
      marginVertical: spacing.s20 - half
    },
    tile: {
      backgroundColor: Colors[theme]?.surface,
      borderRadius: radii.r16,
      padding: spacing.s12,
      ...Shadows(theme).sh
    }
  });

export default styles;
