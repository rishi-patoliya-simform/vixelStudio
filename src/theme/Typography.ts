import { Fonts } from '../assets';
import { scale } from './Metrics';
import type { TextStyle } from 'react-native';

type FontWeight = NonNullable<TextStyle['fontWeight']>;

/**
 * Builds one typography token. Sizes, line heights and letter spacing are scaled like every other value.
 * @param {string} fontFamily - Font family of the token.
 * @param {number} fontSize - Font size in mockup px.
 * @param {FontWeight} fontWeight - Font weight.
 * @param {number} [lineHeight] - Line height in mockup px.
 * @param {number} [letterSpacing] - Letter spacing in mockup px.
 * @returns {TextStyle} The text style.
 */
const token = (
  fontFamily: string,
  fontSize: number,
  fontWeight: FontWeight,
  lineHeight?: number,
  letterSpacing?: number
): TextStyle => ({
  fontFamily,
  fontSize: scale(fontSize, true),
  fontWeight,
  ...(lineHeight !== undefined && { lineHeight: scale(lineHeight, true) }),
  ...(letterSpacing !== undefined && { letterSpacing: scale(letterSpacing, true) })
});

const ui = Fonts.figtree;
const display = Fonts.bricolage;

/**
 * Typography tokens of the design. Names are the ones the screen specs use (`rn.typography`).
 * @type {Record<string, TextStyle>}
 */
const Typography = {
  emoji96: token(ui.regular, 96, '400'),
  emoji56: token(ui.regular, 56, '400'),
  emoji34: token(ui.regular, 34, '400'),
  heading34: token(display.bold, 34, '700', 35.7, -0.85),
  numeral30: token(ui.extraBold, 30, '800'),
  heading28: token(display.bold, 28, '700', 29.4, -0.7),
  heading25: token(display.bold, 25, '700', 26.25, -0.62),
  heading24: token(display.bold, 24, '700', 25.2, -0.6),
  heading22: token(display.bold, 22, '700'),
  heading20Black: token(display.black, 20, '800', 23),
  heading20: token(display.bold, 20, '700'),
  heading20Tight: token(display.bold, 20, '700', 21, -0.5),
  label16Heavy: token(ui.extraBold, 16, '800'),
  label20Bold: token(ui.bold, 20, '700'),
  label16Bold: token(ui.bold, 16, '700'),
  body16: token(ui.regular, 16, '400'),
  body16Relaxed: token(ui.regular, 16, '400', 25.6),
  button: token(ui.bold, 15.5, '700'),
  label15Bold: token(ui.bold, 15, '700'),
  label15BoldSnug: token(ui.bold, 15, '700', 18.75),
  body145Relaxed: token(ui.regular, 14.5, '400', 22.48),
  label14Bold: token(ui.bold, 14, '700'),
  label14Semi: token(ui.semiBold, 14, '600'),
  caption135Bold: token(ui.bold, 13.5, '700'),
  caption135Semi: token(ui.semiBold, 13.5, '600'),
  body13Bold: token(ui.bold, 13, '700', 18.85),
  body13Semi: token(ui.semiBold, 13, '600'),
  body13: token(ui.regular, 13, '400'),
  caption125Bold: token(ui.bold, 12.5, '700'),
  caption12Semi: token(ui.semiBold, 12, '600'),
  caption11Bold: token(ui.bold, 11, '700')
} as const;

export type TypographyToken = keyof typeof Typography;

export default Typography;
