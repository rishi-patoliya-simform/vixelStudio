import React, { createContext, useContext, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing } from 'react-native';
import { FullWindowOverlay } from 'react-native-screens';
import { captureScreen } from 'react-native-view-shot';
import { useTheme } from '../../hooks';
import styleSheet from './ThemeTransitionStyles';
import {
  ThemeTransitionDefaultProps,
  type ThemeTransitionContextValue,
  type ThemeTransitionProviderProps
} from './ThemeTransitionTypes';
import type { ThemeMode } from '../../theme';

// symmetric ease-in-out: holds the old theme briefly, dissolves evenly, settles softly
const FADE_EASING = Easing.bezier(0.45, 0, 0.55, 1);
// if the snapshot has not drawn by then, give up on the fade and switch instantly
const SNAPSHOT_TIMEOUT_MS = 800;

const ThemeTransitionContext = createContext<ThemeTransitionContextValue | undefined>(undefined);

/**
 * Cross-fades between themes: snapshots the screen, lays the snapshot over everything (modals included),
 * switches the theme underneath, then fades the snapshot out on a cubic-bezier curve.
 * Falls back to an instant switch when reduce motion is on or the snapshot fails.
 * @param {ThemeTransitionProviderProps} props - The app tree, fade duration and test id.
 * @returns {React.ReactElement} A React Element.
 */
const ThemeTransitionProvider: React.FC<ThemeTransitionProviderProps> = ({
  children,
  duration = ThemeTransitionDefaultProps.duration!,
  testID = ThemeTransitionDefaultProps.testID!
}): React.ReactElement => {
  const { theme, styles, changeTheme } = useTheme(styleSheet);
  const [snapshotUri, setSnapshotUri] = useState<string>();
  const [opacity] = useState(() => new Animated.Value(1));
  const pendingTheme = useRef<ThemeMode>(undefined);
  const isTransitioning = useRef(false);
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  /**
   * Applies the pending theme without a fade and frees the transition lock.
   */
  const finishInstantly = () => {
    clearTimeout(timeout.current);
    if (pendingTheme.current) changeTheme(pendingTheme.current);
    pendingTheme.current = undefined;
    setSnapshotUri(undefined);
    isTransitioning.current = false;
  };

  /**
   * Swaps the theme under the drawn snapshot and fades the snapshot out.
   */
  const onSnapshotLoad = () => {
    clearTimeout(timeout.current);
    if (!pendingTheme.current) return;
    changeTheme(pendingTheme.current);
    pendingTheme.current = undefined;
    // the theme switch re-renders the whole app; start the fade only after that work has committed,
    // so the fade runs on an idle thread and the new UI is fully drawn under the snapshot
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        Animated.timing(opacity, {
          toValue: 0,
          duration,
          easing: FADE_EASING,
          isInteraction: false,
          useNativeDriver: true
        }).start(() => {
          setSnapshotUri(undefined);
          isTransitioning.current = false;
        })
      )
    );
  };

  /**
   * Snapshots the screen and starts the cross-fade to the given theme.
   * @param {ThemeMode} value - The theme to switch to.
   */
  const changeThemeAnimated = async (value: ThemeMode) => {
    if (value === theme || isTransitioning.current) return;
    isTransitioning.current = true;
    pendingTheme.current = value;
    try {
      if (await AccessibilityInfo.isReduceMotionEnabled()) {
        finishInstantly();
        return;
      }
      const path = await captureScreen({ format: 'jpg', quality: 0.9, result: 'tmpfile' });
      opacity.setValue(1);
      setSnapshotUri(path.startsWith('file://') ? path : `file://${path}`);
      timeout.current = setTimeout(finishInstantly, SNAPSHOT_TIMEOUT_MS);
    } catch {
      finishInstantly();
    }
  };

  return (
    <ThemeTransitionContext.Provider value={{ changeThemeAnimated }}>
      {children}
      {snapshotUri ? (
        <FullWindowOverlay>
          <Animated.Image
            accessibilityElementsHidden
            source={{ uri: snapshotUri }}
            style={[styles.snapshot, { opacity }]}
            fadeDuration={0}
            importantForAccessibility="no-hide-descendants"
            testID={testID}
            onError={finishInstantly}
            onLoad={onSnapshotLoad}
          />
        </FullWindowOverlay>
      ) : null}
    </ThemeTransitionContext.Provider>
  );
};

/**
 * Access to the animated theme switch.
 * @returns {ThemeTransitionContextValue} The animated theme setter.
 */
const useThemeTransition = (): ThemeTransitionContextValue => {
  const context = useContext(ThemeTransitionContext);
  if (!context) throw new Error('useThemeTransition must be used inside ThemeTransitionProvider');
  return context;
};

export { useThemeTransition };
export default ThemeTransitionProvider;
ThemeTransitionProvider.displayName = 'ThemeTransitionProvider';
