import React from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme';
import { LinearGradient } from '../linear-gradient';
import { Text } from '../text';
import styleSheet, { HERO_HEIGHT, HERO_WIDTH } from './HeroStyles';
import { HeroDefaultProps } from './HeroTypes';
import type { HeroProps } from './HeroTypes';

/**
 * Converts a CSS linear-gradient angle into expo-linear-gradient start/end points (unit coordinates).
 * @param {number} angle - CSS angle in degrees.
 * @returns {{ start: { x: number; y: number }; end: { x: number; y: number } }} Gradient points.
 */
const cssAngleToPoints = (angle: number) => {
  const rad = (angle * Math.PI) / 180;
  const dx = Math.sin(rad);
  const dy = -Math.cos(rad);
  // CSS gradient line length for the box, then offsets from the center in unit coordinates
  const length = Math.abs(HERO_WIDTH * dx) + Math.abs(HERO_HEIGHT * dy);
  const ox = (dx * length) / 2 / HERO_WIDTH;
  const oy = (dy * length) / 2 / HERO_HEIGHT;
  return { start: { x: 0.5 - ox, y: 0.5 - oy }, end: { x: 0.5 + ox, y: 0.5 + oy } };
};

/**
 * Detail-screen cover: a 340 high diagonal gradient with a big centered emoji.
 * @param {HeroProps} props - Emoji, gradient color keys and optional angle.
 * @returns {React.ReactElement} A React Element.
 */
const Hero: React.FC<HeroProps> = (props) => {
  const {
    emoji,
    colors,
    angle = HeroDefaultProps.angle,
    accessibilityLabel,
    style,
    testID = HeroDefaultProps.testID
  } = props;
  const { styles } = useTheme(styleSheet);
  const { start, end } = cssAngleToPoints(angle);

  return (
    <LinearGradient
      accessibilityElementsHidden={!accessibilityLabel}
      accessibilityLabel={accessibilityLabel}
      accessible={!!accessibilityLabel}
      colors={[Colors.light[colors[0]], Colors.light[colors[1]]]}
      end={end}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
      start={start}
      style={[styles.container, style]}
      testID={testID}
    >
      <Text variant="emoji96" color="textPrimary">
        {emoji}
      </Text>
    </LinearGradient>
  );
};

export default Hero;
Hero.displayName = 'Hero';
