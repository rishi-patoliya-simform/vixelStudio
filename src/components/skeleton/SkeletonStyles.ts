import { StyleSheet } from 'react-native';
import { Colors, radii, type ThemeMode } from '../../theme';

/**
 * Skeleton block style.
 * @param {ThemeMode} theme - Current theme mode.
 * @returns {Object} Style sheet.
 */
const styleSheet = (theme: ThemeMode) =>
  StyleSheet.create({
    block: { backgroundColor: Colors[theme]?.surface2, borderRadius: radii.r11 },
    line: { backgroundColor: Colors[theme]?.surface2, borderRadius: radii.r4 }
  });

export default styleSheet;
