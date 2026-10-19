import React, { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';
import { Pressable } from '../../../../components';
import { useTheme } from '../../../../hooks';
import { scale } from '../../../../theme';
import styleSheet from './ToggleSwitchStyles';
import type { ToggleSwitchProps } from './ToggleSwitchTypes';

const KNOB_TRAVEL = scale(20);

/**
 * The 50 x 30 pill switch of the menu rows (primary when on, neutral when off).
 * @param {ToggleSwitchProps} props - the props of the switch.
 * @returns {React.ReactElement} A React element.
 */
const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  isOn,
  label,
  testID,
  onToggle
}): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const [knobX] = useState(() => new Animated.Value(isOn ? KNOB_TRAVEL : 0));

  useEffect(() => {
    // motion: the mockup's switch knob moves 20 px between its two states; a short slide is the owner's Animated default
    Animated.timing(knobX, {
      toValue: isOn ? KNOB_TRAVEL : 0,
      duration: 160,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true
    }).start();
  }, [isOn, knobX]);

  return (
    <Pressable
      style={[styles.track, isOn ? styles.trackOn : styles.trackOff]}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: isOn }}
      testID={testID}
      onPress={onToggle}
    >
      <Animated.View style={[styles.knob, { transform: [{ translateX: knobX }] }]} />
    </Pressable>
  );
};

export default ToggleSwitch;
ToggleSwitch.displayName = 'ToggleSwitch';
