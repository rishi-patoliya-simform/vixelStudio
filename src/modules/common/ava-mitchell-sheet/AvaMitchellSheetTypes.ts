/**
 * What the screen needs from its hook.
 */
export interface UseAvaMitchellSheetResult {
  /** Whether the Dark appearance switch is on. */
  isDarkAppearance: boolean;
  /** Whether the Notifications switch is on. */
  isNotificationsOn: boolean;
  /** Logs out: clears the auth state and resets to WelcomeBack. */
  logOut: () => void;
  /** Toggles the Dark appearance switch (changes the app theme). */
  toggleDarkAppearance: () => void;
  /** Toggles the Notifications switch. */
  toggleNotifications: () => void;
}
