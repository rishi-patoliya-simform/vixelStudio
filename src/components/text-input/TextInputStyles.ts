import { StyleSheet } from 'react-native';
import { Fonts } from '../../assets';
import { Colors, type ThemeMode } from '../../theme';

/**
 * Base style of every text input: font and color.
 * @param {ThemeMode} theme - Current theme mode.
 * @returns {Object} Style sheet.
 */
const styleSheet = (theme: ThemeMode) =>
  StyleSheet.create({
    input: {
      color: Colors[theme]?.textPrimary,
      fontFamily: Fonts.figtree.regular
    }
  });

export default styleSheet;
