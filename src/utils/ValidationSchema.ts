import * as Yup from 'yup';
import { Strings } from '../constants';

/**
 * A validation schema for the sign in form.
 * @returns {Yup.ObjectSchema}
 */
export const SigninFormSchema = Yup.object().shape({
  email: Yup.string()
    .required(Strings.YupError.requireEmailError)
    .email(Strings.YupError.invalidEmailError),
  password: Yup.string().required(Strings.YupError.requirePasswordError)
});

/**
 * A validation schema for the sign up form.
 * @returns {Yup.ObjectSchema}
 */
export const SignupFormSchema = Yup.object().shape({
  name: Yup.string().required(Strings.YupError.requireNameError),
  email: Yup.string()
    .required(Strings.YupError.requireEmailError)
    .email(Strings.YupError.invalidEmailError),
  password: Yup.string().required(Strings.YupError.requirePasswordError)
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_PASSWORD_LENGTH = 6;

/**
 * A validation schema for the WelcomeBack log in form (the mockup's rules: email shape, 6+ characters).
 * @returns {Yup.ObjectSchema}
 */
export const LoginFormSchema = Yup.object().shape({
  email: Yup.string()
    .trim()
    .required(Strings.YupError.requireEmailError)
    .matches(EMAIL_PATTERN, Strings.WelcomeBack.invalidEmail),
  password: Yup.string()
    .required(Strings.YupError.requirePasswordError)
    .min(MIN_PASSWORD_LENGTH, Strings.WelcomeBack.shortPassword)
});
