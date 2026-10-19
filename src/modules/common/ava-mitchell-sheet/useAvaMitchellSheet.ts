import { useEffect, useState } from 'react';
import { Animated, BackHandler, Easing, PanResponder } from 'react-native';
import { ROUTES } from '../../../constants';
import { useTheme } from '../../../hooks';
import { AuthActions, useAppDispatch } from '../../../redux';
import { height, ThemeModeEnum } from '../../../theme';
import { navigateBack, navigateWithReset } from '../../../utils';
import type { UseAvaMitchellSheetResult } from './AvaMitchellSheetTypes';

const SLIDE_MS = 280;
const CLOSE_DISTANCE = 120;
const CLOSE_VELOCITY = 0.9;

// motion: the mockup draws the sheet over the screen; the slide-up is the owner's decision (own Animated view)
const slideTo = (value: Animated.Value, toValue: number, onDone?: () => void) => {
  Animated.timing(value, {
    toValue,
    duration: SLIDE_MS,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: true
  }).start(({ finished }) => {
    if (finished) {
      onDone?.();
    }
  });
};

/**
 * Logic of the AvaMitchellSheet: slide-up / slide-down motion, swipe and Android back to close,
 * the two switches and the log out action.
 * @returns {UseAvaMitchellSheetResult} State, handlers and animated values for the screen.
 */
const useAvaMitchellSheet = (): UseAvaMitchellSheetResult => {
  const dispatch = useAppDispatch();
  const { isDark, changeTheme } = useTheme();
  const [isNotificationsOn, setIsNotificationsOn] = useState(true);
  const [translateY] = useState(() => new Animated.Value(height));

  const close = () => slideTo(translateY, height, navigateBack);

  const [panResponder] = useState(() =>
    PanResponder.create({
      onMoveShouldSetPanResponder: (_event, gesture) =>
        gesture.dy > 6 && Math.abs(gesture.dy) > Math.abs(gesture.dx),
      onPanResponderMove: (_event, gesture) => {
        translateY.setValue(Math.max(0, gesture.dy));
      },
      onPanResponderRelease: (_event, gesture) => {
        if (gesture.dy > CLOSE_DISTANCE || gesture.vy > CLOSE_VELOCITY) {
          slideTo(translateY, height, navigateBack);
        } else {
          slideTo(translateY, 0);
        }
      },
      onPanResponderTerminate: () => slideTo(translateY, 0)
    })
  );

  useEffect(() => {
    slideTo(translateY, 0);
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      slideTo(translateY, height, navigateBack);
      return true;
    });
    return () => subscription.remove();
  }, [translateY]);

  const backdropOpacity = translateY.interpolate({
    inputRange: [0, height],
    outputRange: [1, 0],
    extrapolate: 'clamp'
  });

  // clears the auth state, slides the sheet down, then resets the stack to WelcomeBack
  const logOut = () => {
    dispatch(AuthActions.logout());
    slideTo(translateY, height, () => navigateWithReset(ROUTES.WelcomeBack));
  };

  const toggleDarkAppearance = () => changeTheme(isDark ? ThemeModeEnum.light : ThemeModeEnum.dark);

  const toggleNotifications = () => setIsNotificationsOn((value) => !value);

  return {
    backdropOpacity,
    isDarkAppearance: isDark,
    isNotificationsOn,
    panHandlers: panResponder.panHandlers,
    translateY,
    close,
    logOut,
    toggleDarkAppearance,
    toggleNotifications
  };
};

export default useAvaMitchellSheet;
