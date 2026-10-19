import { StyleSheet } from 'react-native';
import { Colors, scale, type ThemeMode } from '../../../theme';

/**
 * Styles of the AvaMitchellSheet placeholder.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    panel: {
      backgroundColor: Colors[theme]?.surface,
      borderRadius: scale(20),
      padding: scale(24)
    },
    screen: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.scrim,
      flex: 1,
      justifyContent: 'center'
    }
  });

export default styles;
