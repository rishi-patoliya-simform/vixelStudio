import type { Animated, PanResponderInstance } from 'react-native';

/**
 * What the screen needs from its hook.
 */
export interface UseAvaMitchellSheetResult {
  /** Backdrop opacity, tied to the slide position. */
  backdropOpacity: Animated.AnimatedInterpolation<number>;
  /** Whether the Dark appearance switch is on. */
  isDarkAppearance: boolean;
  /** Whether the Notifications switch is on. */
  isNotificationsOn: boolean;
  /** Pan handlers of the swipe-down gesture. */
  panHandlers: PanResponderInstance['panHandlers'];
  /** Vertical slide offset of the panel. */
  translateY: Animated.Value;
  /** Slides the sheet down, then goes back. */
  close: () => void;
  /** Logs out: closes the overlays back to WelcomeBack. */
  logOut: () => void;
  /** Toggles the Dark appearance switch (changes the app theme). */
  toggleDarkAppearance: () => void;
  /** Toggles the Notifications switch. */
  toggleNotifications: () => void;
}
