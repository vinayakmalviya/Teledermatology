import { createPromiseAction } from '@adobe/redux-saga-promise';

export const SET_AUTH = 'SET_AUTH';
export const PHONE_COMPLETE = 'PHONE_COMPLETE';
export const OTP_COMPLETE = 'OTP_COMPLETE';
export const NEW_REGISTER = 'NEW_REGISTER';
export const AUTH_COMPLETE = 'AUTH_COMPLETE';
export const AUTH_FAIL = 'AUTH_FAIL';

export const setAuthAction = (auth) => ({
  type: SET_AUTH,
  payload: {
    auth,
  },
});

export const loginWithPhoneAction = createPromiseAction('PHONE_LOGIN');

export const otpAction = createPromiseAction('OTP_CONFIRM');

export const registerUserAction = createPromiseAction('REGISTER_USER');
