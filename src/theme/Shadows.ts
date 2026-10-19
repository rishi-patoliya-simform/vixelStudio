import Colors, { type ThemeMode } from './Colors';
import type { ViewStyle } from 'react-native';

/**
 * Shadow tokens of the design as exact CSS box shadows (React Native 0.83 supports `boxShadow`).
 * Keys follow the mockup's token names; border-like inset shadows swap with the theme.
 * @param {ThemeMode} theme - The current theme mode.
 * @returns {Record<string, Pick<ViewStyle, 'boxShadow'>>} The shadow styles.
 */
const shadows = (theme: ThemeMode): Record<string, Pick<ViewStyle, 'boxShadow'>> => ({
  /** Inset hairline ring in the border color. */
  s1: { boxShadow: `${Colors[theme]?.border} 0px 0px 0px 1.5px inset` },
  /** Card elevation. */
  sh: { boxShadow: 'rgba(15, 42, 51, 0.06) 0px 1px 2px 0px' },
  /** Floating glass button. */
  s3: { boxShadow: 'rgba(0, 0, 0, 0.12) 0px 4px 14px 0px' },
  /** Top divider line (light). */
  s4: { boxShadow: `${Colors.light.border} 0px -1px 0px 0px` },
  /** Small overlay chip. */
  s5: { boxShadow: 'rgba(0, 0, 0, 0.2) 0px 2px 6px 0px' },
  /** Top divider line (dark). */
  s6: { boxShadow: `${Colors.dark.border} 0px -1px 0px 0px` },
  /** Inset hairline ring (dark). */
  s7: { boxShadow: `${Colors.dark.border} 0px 0px 0px 1.5px inset` }
});

export default shadows;
