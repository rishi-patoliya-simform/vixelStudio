import React, { type ReactNode } from 'react';
import Svg, { type SvgProps } from 'react-native-svg';

export interface SvgIconProps extends SvgProps {
  size?: number;
  /** Fills the shapes with the icon color (mockup: `.heart.on svg{fill:currentColor}`). */
  filled?: boolean;
}

/**
 * Creates a stroke icon component drawn on the 24 x 24 grid used by the mockup's icon set.
 * The stroke follows `color` (currentColor in the source files) and the size is set by the caller.
 * @param {ReactNode} children - The svg shapes of the icon.
 * @returns {React.FC<SvgIconProps>} The icon component.
 */
const createSvgIcon = (children: ReactNode): React.FC<SvgIconProps> => {
  /**
   * The icon component.
   * @param {SvgIconProps} props - Size, color and svg props.
   * @returns {React.ReactElement} A React Element.
   */
  const SvgIcon = ({
    size = 20,
    color = 'currentColor',
    filled = false,
    ...rest
  }: SvgIconProps) => (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? color : 'none'}
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {children}
    </Svg>
  );
  return SvgIcon;
};

export default createSvgIcon;
