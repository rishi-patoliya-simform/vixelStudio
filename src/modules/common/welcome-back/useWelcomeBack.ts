import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Keyboard } from 'react-native';
import { ROUTES, Strings } from '../../../constants';
import { useFormFocus } from '../../../hooks';
import { AuthActions, AuthSelectors, useAppDispatch, useAppSelector } from '../../../redux';
import { navigateWithPush, LoginFormSchema } from '../../../utils';
import { LOGIN_FIELD_ORDER, LOGIN_INITIAL_VALUES, type LoginFieldName } from './WelcomeBackTypes';
import type { LoginRequest } from '../../../types';

/**
 * Logic of the WelcomeBack screen: the log in form, the password visibility and the login request
 * (through the auth slice and its thunk).
 * @returns {object} Form state, handlers and flags for the screen.
 */
const useWelcomeBack = () => {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(AuthSelectors.getLoading);
  const error = useAppSelector(AuthSelectors.getError);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const formik = useFormik<LoginRequest>({
    initialValues: LOGIN_INITIAL_VALUES,
    validationSchema: LoginFormSchema,
    validateOnMount: true,
    onSubmit: async (values) => {
      const result = await dispatch(
        AuthActions.loginRequest({
          data: { email: values.email.trim(), password: values.password }
        })
      );
      if (AuthActions.loginRequest.fulfilled.match(result)) {
        // close the keyboard first so ExploreModal does not open with a stale keyboard state;
        // not KeyboardController.dismiss(): its promise waits for a hide event that never comes
        // when the library already thinks the keyboard is visible, so navigation never happened
        Keyboard.dismiss();
        navigateWithPush(ROUTES.ExploreModal);
      }
    }
  });

  /**
   * Validates, then submits; on invalid data shows the errors and focuses the first invalid field.
   * @param {(name: LoginFieldName) => void} focusField - Focuses a field by name.
   * @returns {Promise<void>} Resolves when done.
   */
  const submit = async (focusField: (name: LoginFieldName) => void): Promise<void> => {
    if (isLoading) {
      return;
    }
    const errors = await formik.validateForm();
    const firstInvalid = LOGIN_FIELD_ORDER.find((name) => errors[name]);
    if (firstInvalid) {
      formik.setTouched({ email: true, password: true });
      focusField(firstInvalid);
      return;
    }
    await formik.submitForm();
  };

  const { getFieldProps, focusField } = useFormFocus(LOGIN_FIELD_ORDER, (focus) => {
    submit(focus);
  });

  const bannerMessage = error ? (error.message ?? Strings.WelcomeBack.loginMismatch) : undefined;

  useEffect(() => {
    if (bannerMessage) {
      AccessibilityInfo.announceForAccessibility(bannerMessage);
    }
  }, [bannerMessage]);

  /**
   * Returns the visible error of a field (only once the user touched it).
   * @param {LoginFieldName} name - The field name.
   * @returns {string | undefined} The message.
   */
  const getFieldError = (name: LoginFieldName): string | undefined =>
    formik.touched[name] ? formik.errors[name] : undefined;

  /**
   * Updates a field and hides the login error banner.
   * @param {LoginFieldName} name - The field name.
   * @param {string} value - The new value.
   * @returns {void}
   */
  const changeField = (name: LoginFieldName, value: string): void => {
    if (error) {
      dispatch(AuthActions.clearError());
    }
    formik.setFieldValue(name, value);
  };

  /**
   * Toggles the password visibility.
   * @returns {void}
   */
  const togglePassword = (): void => setIsPasswordVisible((visible) => !visible);

  const isLoginDisabled = !formik.values.email.trim() || !formik.values.password;

  return {
    values: formik.values,
    isLoading,
    isLoginDisabled,
    isPasswordVisible,
    bannerMessage,
    getFieldProps,
    getFieldError,
    changeField,
    blurField: (name: LoginFieldName) => formik.setFieldTouched(name, true),
    focusField,
    togglePassword,
    onSubmitPress: () => submit(focusField)
  };
};

export default useWelcomeBack;
