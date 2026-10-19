import React from 'react';
import { Image as RNImage } from 'react-native';
import type { ImageProps } from './ImageTypes';

/**
 * The app's Image. Owns the default resize mode (and later placeholder / caching).
 * @param {ImageProps} props - Image props.
 * @returns {React.ReactElement} A React Element.
 */
const Image = ({ resizeMode = 'cover', ...rest }: ImageProps) => (
  <RNImage resizeMode={resizeMode} {...rest} />
);

export default Image;
