import { PixelRatio } from 'react-native';
import Colors, { type ThemeMode } from './Colors';
import { scale } from './Metrics';

/**
 * Border roles of the design. Each role points to a color token; the width is the design's CSS px.
 */
export type BorderRole = 'subtle' | 'subtleDark' | 'ring';

/**
 * Resolves the color of a border role.
 * @param {ThemeMode} theme - The current theme mode.
 * @param {BorderRole} role - The border role.
 * @returns {string} The color.
 */
const roleColor = (theme: ThemeMode, role: BorderRole): string => {
  switch (role) {
    case 'subtleDark':
      return Colors.dark.border;
    case 'ring':
      return Colors.light.surface;
    default:
      return Colors[theme]?.border;
  }
};

/**
 * Scales a CSS px width and snaps it to a device pixel so thin lines stay crisp.
 * @param {number} width - Width in mockup px.
 * @returns {number} The scaled, pixel-snapped width.
 */
const snap = (width: number): number => PixelRatio.roundToNearestPixel(scale(width, true));

/**
 * Global border helpers: one place to change a line app-wide.
 * Usage: `...Borders.all(theme, 'subtle')`, `...Borders.top(theme, 'subtle', 1.5)`.
 */
const Borders = {
  all: (theme: ThemeMode, role: BorderRole = 'subtle', width: number = 1) => ({
    borderColor: roleColor(theme, role),
    borderWidth: snap(width)
  }),
  top: (theme: ThemeMode, role: BorderRole = 'subtle', width: number = 1) => ({
    borderTopColor: roleColor(theme, role),
    borderTopWidth: snap(width)
  }),
  bottom: (theme: ThemeMode, role: BorderRole = 'subtle', width: number = 1) => ({
    borderBottomColor: roleColor(theme, role),
    borderBottomWidth: snap(width)
  }),
  left: (theme: ThemeMode, role: BorderRole = 'subtle', width: number = 1) => ({
    borderLeftColor: roleColor(theme, role),
    borderLeftWidth: snap(width)
  }),
  right: (theme: ThemeMode, role: BorderRole = 'subtle', width: number = 1) => ({
    borderRightColor: roleColor(theme, role),
    borderRightWidth: snap(width)
  })
};

export default Borders;
