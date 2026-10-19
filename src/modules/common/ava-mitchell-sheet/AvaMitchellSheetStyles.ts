import { StyleSheet } from 'react-native';
import { Colors, radii, type ThemeMode } from '../../../theme';

/**
 * Styles of the AvaMitchellSheet screen.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: Colors[theme]?.scrim
    },
    backdropPress: {
      flex: 1
    },
    panel: {
      backgroundColor: Colors[theme]?.background,
      borderTopLeftRadius: radii.r28,
      borderTopRightRadius: radii.r28
    },
    screen: {
      backgroundColor: Colors[theme]?.transparent,
      flex: 1,
      justifyContent: 'flex-end'
    }
  });

export default styles;
