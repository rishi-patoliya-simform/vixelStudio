/**
 * A collection of colors used in the theme.
 * @type {Object}
 */

// Static keys: the same value in light and dark
type Keys =
  | 'primaryDark'
  | 'secondary'
  | 'gray'
  | 'error'
  | 'pink'
  | 'orange'
  | 'lightBlue'
  | 'red'
  | 'darkBlue'
  | 'transparent'
  | 'green'
  | 'sun'
  | 'success'
  | 'danger'
  | 'glass'
  | 'photoScrim'
  | 'pureBlack'
  | 'gradientRust'
  | 'gradientMaroon'
  | 'gradientRose'
  | 'gradientTealDeep'
  | 'gradientAqua'
  | 'gradientPeach'
  | 'gradientTealLight'
  | 'gradientBlue'
  | 'gradientSky'
  | 'gradientAmber'
  | 'backgroundDark'
  | 'surfaceDark'
  | 'primarySoftDark'
  | 'textPrimaryDark'
  | 'textSecondaryDark'
  | 'textMutedDark'
  | 'borderDark';

// Keys whose value changes between light and dark
type ModeKeys =
  | 'primary'
  | 'primarySoft'
  | 'onPrimary'
  | 'background'
  | 'surface'
  | 'surface2'
  | 'textPrimary'
  | 'textSecondary'
  | 'textMuted'
  | 'border'
  | 'successSoft'
  | 'dangerSoft'
  | 'scrim';

// Define common keys for colors
type CommonKeys = 'white' | 'black' | 'transparentBlack' | 'transparentWhite';

// Static theme colors with corresponding color values
const themeColors: Record<Keys, string> = {
  primaryDark: '#3BB4C6',
  secondary: '#F1C336',
  gray: '#7B7B7B',
  error: '#E53E3E',
  pink: '#BA25EB',
  orange: '#F39C3C',
  lightBlue: '#3787FC',
  red: '#DD2C2C',
  darkBlue: '#374dfc',
  transparent: 'transparent',
  green: '#34A853',
  sun: '#FFB53D',
  success: '#14895A',
  danger: '#D23F45',
  glass: '#FFFFFFE6',
  photoScrim: '#0000008C',
  pureBlack: '#000000',
  gradientRust: '#C2410C',
  gradientMaroon: '#7C2D12',
  gradientRose: '#F43F5E',
  gradientTealDeep: '#0E7490',
  gradientAqua: '#A5F3FC',
  gradientPeach: '#F6A355',
  gradientTealLight: '#56C1CF',
  gradientBlue: '#0369A1',
  gradientSky: '#7DD3FC',
  gradientAmber: '#FDBA74',
  backgroundDark: '#08171B',
  surfaceDark: '#10252B',
  primarySoftDark: '#123B43',
  textPrimaryDark: '#E5F0F2',
  textSecondaryDark: '#A2B8BE',
  textMutedDark: '#6C8890',
  borderDark: '#1E3940'
};

// Light values of the keys that change per mode
const lightModeColors: Record<ModeKeys, string> = {
  primary: '#0A6E7F',
  primarySoft: '#D8EEF1',
  onPrimary: '#FFFFFF',
  background: '#EEF3F4',
  surface: '#FFFFFF',
  surface2: '#E2EAEC',
  textPrimary: '#0F2A33',
  textSecondary: '#4B626A',
  textMuted: '#8197A0',
  border: '#DAE4E7',
  successSoft: '#DCF3E8',
  dangerSoft: '#FBE4E5',
  scrim: '#06161C7A'
};

// Dark values of the keys that change per mode
const darkModeColors: Record<ModeKeys, string> = {
  primary: '#3BB4C6',
  primarySoft: '#123B43',
  onPrimary: '#04181C',
  background: '#08171B',
  surface: '#10252B',
  surface2: '#1A343B',
  textPrimary: '#E5F0F2',
  textSecondary: '#A2B8BE',
  textMuted: '#6C8890',
  border: '#1E3940',
  successSoft: '#0E3426',
  dangerSoft: '#3E1719',
  scrim: '#0000009E'
};

// Define common colors with corresponding color values
const commonColors: Record<CommonKeys, string> = {
  white: '#FFFFFF',
  black: '#000000',
  transparentBlack: '#00000000',
  transparentWhite: '#FFFFFF00'
};

// Define ThemeColors as a combination of static, per-mode and common colors
type ThemeColors = Record<Keys, string> & Record<ModeKeys, string> & Record<CommonKeys, string>;

/**
 * A light theme object.
 * @returns {ThemeColors}
 */
const light: ThemeColors = {
  ...themeColors,
  ...lightModeColors,
  black: commonColors.black,
  white: commonColors.white,
  transparentWhite: commonColors.transparentWhite,
  transparentBlack: commonColors.transparentBlack
};

/**
 * A dark theme object.
 * @returns {ThemeColors}
 */
const dark: ThemeColors = {
  ...themeColors,
  ...darkModeColors,
  black: commonColors.white,
  white: commonColors.black,
  transparentWhite: commonColors.transparentBlack,
  transparentBlack: commonColors.transparentWhite
};

export enum ThemeModeEnum {
  'light' = 'light',
  'dark' = 'dark',
  'system' = 'system'
}

export type ThemeMode = ThemeModeEnum.light | ThemeModeEnum.dark;

export default { light, dark };
