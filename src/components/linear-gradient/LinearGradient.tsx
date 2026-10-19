import { LinearGradient as ExpoLinearGradient } from 'expo-linear-gradient';
import React from 'react';
import type { LinearGradientProps } from './LinearGradientTypes';

/**
 * The app's LinearGradient (one wrapper over the chosen gradient library).
 * @param {LinearGradientProps} props - Gradient props.
 * @returns {React.ReactElement} A React Element.
 */
const LinearGradient = (props: LinearGradientProps) => <ExpoLinearGradient {...props} />;

export default LinearGradient;
