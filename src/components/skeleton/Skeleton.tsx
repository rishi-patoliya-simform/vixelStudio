import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { scale } from '../../theme';
import styleSheet from './SkeletonStyles';
import type { SkeletonProps } from './SkeletonTypes';

/**
 * Skeleton primitive (block / line / circle). Compose it into row skeletons that use the same
 * container styles and fixed heights as the real row so nothing moves when content arrives.
 * @param {SkeletonProps} props - Shape and size.
 * @returns {React.ReactElement} A React Element.
 */
const Skeleton = ({
  variant = 'block',
  width = '100%',
  height = 16,
  radius,
  style
}: SkeletonProps) => {
  const { styles } = useTheme(styleSheet);
  const size = typeof width === 'number' ? scale(width) : width;
  const h = scale(height);
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        variant === 'line' ? styles.line : styles.block,
        { width: variant === 'circle' ? h : size, height: h },
        variant === 'circle' && { borderRadius: h / 2 },
        radius !== undefined && { borderRadius: scale(radius) },
        style
      ]}
    />
  );
};

export default Skeleton;
