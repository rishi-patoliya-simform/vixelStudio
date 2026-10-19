import React from 'react';
import { Svgs } from '../../assets';
import { useTheme } from '../../hooks';
import { Colors, scale } from '../../theme';
import type { IconProps } from './IconTypes';

/**
 * Draws one of the mockup's SVG icons, tinted by a theme color.
 * @param {IconProps} props - Icon name, size and color.
 * @returns {React.ReactElement} A React Element.
 */
const Icon = ({ name, size = 20, color = 'textPrimary', tint, filled, testID }: IconProps) => {
  const { theme } = useTheme();
  const Svg = Svgs[name];
  const resolved = tint ?? Colors[theme]?.[color as keyof (typeof Colors)['light']];
  return <Svg size={scale(size)} color={resolved} filled={filled} testID={testID} />;
};

export default Icon;
