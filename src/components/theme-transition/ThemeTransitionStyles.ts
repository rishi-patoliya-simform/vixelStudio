import { StyleSheet } from 'react-native';

/**
 * Style sheet of the theme transition overlay. The snapshot covers the whole window, so it holds no theme colors.
 * @returns {StyleSheet} The styles.
 */
const styleSheet = () =>
  StyleSheet.create({
    snapshot: {
      ...StyleSheet.absoluteFillObject
    }
  });

export default styleSheet;
