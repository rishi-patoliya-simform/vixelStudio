import { StyleSheet } from 'react-native';
import { Colors, type ThemeMode } from '../../../theme';

/**
 * Styles of the WelcomeBack placeholder.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    screen: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.background,
      flex: 1,
      justifyContent: 'center'
    }
  });

export default styles;
