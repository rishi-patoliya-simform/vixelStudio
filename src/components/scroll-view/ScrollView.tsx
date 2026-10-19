import React from 'react';
import { ScrollView as RNScrollView } from 'react-native';
import type { ScrollViewProps } from './ScrollViewTypes';

/**
 * The app's ScrollView. Owns keyboard tap behavior and indicators for every scrolling screen.
 * @param {ScrollViewProps} props - ScrollView props.
 * @returns {React.ReactElement} A React Element.
 */
const ScrollView = ({
  keyboardShouldPersistTaps = 'handled',
  showsVerticalScrollIndicator = false,
  children,
  ...rest
}: ScrollViewProps) => (
  <RNScrollView
    keyboardShouldPersistTaps={keyboardShouldPersistTaps}
    showsVerticalScrollIndicator={showsVerticalScrollIndicator}
    {...rest}
  >
    {children}
  </RNScrollView>
);

export default ScrollView;
