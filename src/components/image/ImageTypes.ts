import type { ComponentProps, ComponentRef } from 'react';
import type { Image as RNImage } from 'react-native';

export type ImageProps = ComponentProps<typeof RNImage>;
export type ImageRef = ComponentRef<typeof RNImage>;
