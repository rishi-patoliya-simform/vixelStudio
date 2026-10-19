import { StyleSheet } from 'react-native';
import { Colors, spacing, type ThemeMode } from '../../../theme';

/**
 * Styles of the ExploreModal screen.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    screen: {
      backgroundColor: Colors[theme]?.background,
      flex: 1
    },
    scroll: {
      flex: 1
    },
    search: {
      marginBottom: spacing.s12,
      marginHorizontal: spacing.s20
    }
  });

export default styles;
