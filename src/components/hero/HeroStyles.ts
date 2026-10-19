import { StyleSheet } from 'react-native';
import { scale } from '../../theme';

/** Cover height in the mockup (.hero: 340px). */
export const HERO_HEIGHT = 340;
/** Mockup frame width, used to turn the CSS angle into gradient points. */
export const HERO_WIDTH = 372;

/**
 * Styles of the Hero cover (the emoji uses the `emoji96` Text variant).
 * @returns {Object} Style sheet.
 */
const styleSheet = () =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      height: scale(HERO_HEIGHT),
      justifyContent: 'center',
      width: '100%'
    }
  });

export default styleSheet;
