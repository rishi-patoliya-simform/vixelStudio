import { StyleSheet } from 'react-native';
import { Colors, type ThemeMode } from '../../../theme';

/**
 * Styles of the AvaMitchellSheet screen.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    screen: {
      backgroundColor: Colors[theme]?.background,
      flex: 1
    }
  });

export default styles;
