import React, { useRef } from 'react';
import { Pressable as RNPressable, type GestureResponderEvent, type ViewStyle } from 'react-native';
import { scale } from '../../theme';
import type { PressableProps } from './PressableTypes';

const HIT_SLOP = scale(6);

/**
 * The app's Pressable. Owns press feedback, hit area, role and the double-tap guard for the whole app.
 * @param {PressableProps} props - Pressable props plus feedback knobs.
 * @returns {React.ReactElement} A React Element.
 */
const Pressable = ({
  pressScale = 1,
  pressOpacity = 1,
  guardMs = 0,
  onPressFeedback,
  onPress,
  style,
  hitSlop = HIT_SLOP,
  accessibilityRole = 'button',
  children,
  ...rest
}: PressableProps) => {
  const lastPress = useRef<number>(0);

  /**
   * Accepts the press unless it is inside the double-tap guard window.
   * @param {GestureResponderEvent} event - The press event.
   * @returns {void}
   */
  const handlePress = (event: GestureResponderEvent) => {
    const now = Date.now();
    if (guardMs > 0 && now - lastPress.current < guardMs) {
      return;
    }
    lastPress.current = now;
    onPressFeedback?.();
    onPress?.(event);
  };

  return (
    <RNPressable
      hitSlop={hitSlop}
      accessibilityRole={accessibilityRole}
      style={(state) => {
        const resolved = typeof style === 'function' ? style(state) : style;
        const pressed: ViewStyle | undefined = state.pressed
          ? { opacity: pressOpacity, transform: [{ scale: pressScale }] }
          : undefined;
        return [resolved, pressed];
      }}
      onPress={handlePress}
      {...rest}
    >
      {children}
    </RNPressable>
  );
};

export default Pressable;
