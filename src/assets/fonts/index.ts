import { Platform } from 'react-native';

/**
 * Embedded font names (files from @expo-google-fonts, linked natively by the expo-font plugin in app.config.js).
 * Natively embedded fonts resolve by the font's PostScript name on iOS and by the file name on Android,
 * so each entry picks the right one per platform.
 * Figtree is the UI face, Bricolage Grotesque the display face. The mockup asks for Bricolage weight 900;
 * the family tops out at 800, which is what the mockup's browser rendered, so `black` maps to ExtraBold.
 * @param {string} ios - PostScript name (iOS).
 * @param {string} android - File name without extension (Android).
 * @returns {string} The font family for the current platform.
 */
const font = (ios: string, android: string): string => Platform.select({ ios, default: android });

export default {
  figtree: {
    regular: font('Figtree-Regular', 'Figtree_400Regular'),
    semiBold: font('Figtree-SemiBold', 'Figtree_600SemiBold'),
    bold: font('Figtree-Bold', 'Figtree_700Bold'),
    extraBold: font('Figtree-ExtraBold', 'Figtree_800ExtraBold')
  },
  bricolage: {
    bold: font('BricolageGrotesque-Bold', 'BricolageGrotesque_700Bold'),
    black: font('BricolageGrotesque-ExtraBold', 'BricolageGrotesque_800ExtraBold')
  }
};
