import { useState } from 'react';
import { useThemeTransition } from '../../../components';
import { ROUTES } from '../../../constants';
import { useTheme } from '../../../hooks';
import { AuthActions, useAppDispatch } from '../../../redux';
import { ThemeModeEnum } from '../../../theme';
import { navigateWithReset } from '../../../utils';
import type { UseAvaMitchellSheetResult } from './AvaMitchellSheetTypes';

/**
 * Logic of the AvaMitchellSheet (Profile tab): the two switches and the log out action.
 * @returns {UseAvaMitchellSheetResult} State and handlers for the screen.
 */
const useAvaMitchellSheet = (): UseAvaMitchellSheetResult => {
  const dispatch = useAppDispatch();
  const { isDark } = useTheme();
  const { changeThemeAnimated } = useThemeTransition();
  const [isNotificationsOn, setIsNotificationsOn] = useState(true);

  // clears the auth state, then resets the stack to WelcomeBack
  const logOut = () => {
    dispatch(AuthActions.logout());
    navigateWithReset(ROUTES.WelcomeBack);
  };

  const toggleDarkAppearance = () =>
    changeThemeAnimated(isDark ? ThemeModeEnum.light : ThemeModeEnum.dark);

  const toggleNotifications = () => setIsNotificationsOn((value) => !value);

  return {
    isDarkAppearance: isDark,
    isNotificationsOn,
    logOut,
    toggleDarkAppearance,
    toggleNotifications
  };
};

export default useAvaMitchellSheet;
