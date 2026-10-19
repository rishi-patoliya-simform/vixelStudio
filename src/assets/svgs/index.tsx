import React from 'react';
import { Circle, Path, Rect } from 'react-native-svg';
import createSvgIcon from './SvgIcon';

/**
 * The mockup's icons as components. Names are the app names recorded for each mockup asset.
 * @type {Object}
 */
const Svgs = {
  bell: createSvgIcon(
    <>
      <Path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <Path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </>
  ),
  chevronDown: createSvgIcon(<Path d="m6 9 6 6 6-6" />),
  chevronLeft: createSvgIcon(<Path d="m15 18-6-6 6-6" />),
  compass: createSvgIcon(
    <>
      <Circle cx="12" cy="12" r="9.5" />
      <Path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5z" />
    </>
  ),
  eye: createSvgIcon(
    <>
      <Path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <Circle cx="12" cy="12" r="3" />
    </>
  ),
  eyeOff: createSvgIcon(
    <Path d="M2 2l20 20M6.7 6.7C4 8.5 2 12 2 12s3 7 10 7c2 0 3.8-.6 5.3-1.5M10 5.2c.6-.1 1.3-.2 2-.2 7 0 10 7 10 7s-.8 1.8-2.5 3.6" />
  ),
  filters: createSvgIcon(
    <>
      <Path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1" />
      <Circle cx="15" cy="6" r="2" />
      <Circle cx="9" cy="12" r="2" />
      <Circle cx="17" cy="18" r="2" />
    </>
  ),
  heart: createSvgIcon(
    <Path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  ),
  home: createSvgIcon(<Path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />),
  lock: createSvgIcon(
    <>
      <Rect x="3" y="11" width="18" height="11" rx="2" />
      <Path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  mail: createSvgIcon(
    <>
      <Rect x="2" y="4" width="20" height="16" rx="2" />
      <Path d="m22 7-10 6L2 7" />
    </>
  ),
  moon: createSvgIcon(<Path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />),
  search: createSvgIcon(
    <>
      <Circle cx="11" cy="11" r="7" />
      <Path d="m20 20-3.5-3.5" />
    </>
  ),
  user: createSvgIcon(
    <>
      <Circle cx="12" cy="8" r="4" />
      <Path d="M4 21a8 8 0 0 1 16 0" />
    </>
  )
};

export type SvgName = keyof typeof Svgs;

export default Svgs;
