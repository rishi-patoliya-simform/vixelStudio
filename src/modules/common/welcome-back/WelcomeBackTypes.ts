import type { LoginRequest } from '../../../types';

/**
 * Field names of the log in form, in screen order.
 */
export type LoginFieldName = keyof LoginRequest;

export const LOGIN_FIELD_ORDER: readonly LoginFieldName[] = ['email', 'password'];

export const LOGIN_INITIAL_VALUES: LoginRequest = { email: '', password: '' };
