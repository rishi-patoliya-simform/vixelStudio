import { Dimensions, Platform, type ScaledSize } from 'react-native';

/**
 * Get the width and height of the device screen.
 * @returns {ScaledSize} - the width and height of the device screen.
 */
let { width, height }: ScaledSize = Dimensions.get('window');

if (width > height) {
  [width, height] = [height, width];
}

//Guideline sizes are based on standard ~5" screen mobile device
const guidelineBaseWidth: number = 375;

const guidelineBaseHeight: number = 812;

const baseWidth: number = width / guidelineBaseWidth;

const baseHeight: number = height / guidelineBaseHeight;

// Calculate the base size by averaging the base width and base height.
let baseSize: number = (baseWidth + baseHeight) / 2;

// Consider 1.2 as a threshold for identifying tablets based on analyzing multiple devices.
const isTablet: boolean = (Platform.OS === 'ios' && Platform.isPad) || baseSize > 1.2;

// Adjust the base size based on whether the device is identified as a tablet or not.
baseSize = (baseWidth + baseHeight) * (isTablet ? 0.4 : 0.5);

/**
 * Converts the provided size based on the calculated base size.
 * @param {number} size - The screen's size that UI element should cover
 * @returns {number} The scaled size depending on the current device's screen size.
 */
const scale = (size: number, disableCeil: boolean = false): number =>
  disableCeil ? size * baseSize : Math.ceil(size * baseSize);

/**
 * A type that contains the global metrics for the current device.
 * @typedef {Object} GlobalMetricsType - A type that contains the global metrics for the current device.
 * @property {boolean} isAndroid - Whether the current device is an Android device.
 */
interface GlobalMetricsType {
  isAndroid: boolean;
  isIos: boolean;
  isPad: boolean;
  isTV: boolean;
  isWeb: boolean;
}

/**
 * A type that contains the global metrics for the app.
 * @type {GlobalMetricsType}
 */
const globalMetrics: GlobalMetricsType = {
  isAndroid: Platform.OS === 'android',
  isIos: Platform.OS === 'ios',
  isPad: Platform.OS === 'ios' && Platform.isPad,
  isTV: Platform.isTV,
  isWeb: Platform.OS === 'web'
};

/**
 * Spacing scale of the design. Keys are the pixel value in the mockup, values are scaled to the device.
 * @type {Record<string, number>}
 */
const spacing = {
  s1: scale(1),
  s2: scale(2),
  s3: scale(3),
  s4: scale(4),
  s6: scale(6),
  s7: scale(7),
  s8: scale(8),
  s10: scale(10),
  s11: scale(11),
  s12: scale(12),
  s14: scale(14),
  s16: scale(16),
  s18: scale(18),
  s20: scale(20),
  s22: scale(22),
  s23: scale(23),
  s24: scale(24),
  s28: scale(28),
  s30: scale(30),
  s32: scale(32),
  s36: scale(36),
  s52: scale(52),
  s56: scale(56),
  s74: scale(74)
} as const;

/**
 * Corner radius scale of the design. Keys are the pixel value in the mockup, values are scaled.
 * @type {Record<string, number>}
 */
const radii = {
  r3: scale(3),
  r4: scale(4),
  r11: scale(11),
  r15: scale(15),
  r16: scale(16),
  r20: scale(20),
  r22: scale(22),
  r24: scale(24),
  r28: scale(28),
  r47: scale(47),
  full: 999
} as const;

export { globalMetrics, radii, scale, spacing, width, height };
