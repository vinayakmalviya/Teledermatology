import { put, call, select } from 'redux-saga/effects';
import {
  resolvePromiseAction,
  rejectPromiseAction,
} from '@adobe/redux-saga-promise';

import API from '../config/API';
import {
  PHONE_COMPLETE,
  NEW_REGISTER,
  AUTH_COMPLETE,
} from '../actions/authActions';
import errorTypes from '../constants/errorTypes';

const requestAPI = (route, request, payload) =>
  API({
    url: route,
    method: request,
    data: payload,
  })
    .then((response) => ({ response: response.data, error: null }))
    .catch((err) => {
      const { status = {}, data = {} } = err.response || {};

      let error = {};

      switch (status) {
        case 404:
          error = {
            type: errorTypes.COMMON.INTERNAL_ERROR,
            message: data.message,
          };
          break;
        case 500:
          error = {
            type: errorTypes.COMMON.SERVER_ERROR,
            details: data.message,
          };
          break;
        case 422:
          error = {
            type: errorTypes.COMMON.INVALID_REQUEST,
            details: data.error,
          };
          break;
        case 400:
          error = {
            type: errorTypes.userError,
            message: data.message,
            details: data.details || {},
          };
          break;
        default:
          error = {
            type: errorTypes.COMMON.NETWORK_ERROR,
          };
          break;
      }

      return {
        response: null,
        error,
      };
    });

const retrieveToken = (authProvider) =>
  authProvider.currentUser.getIdToken(true);

const phoneAuth = (authProvider, phoneNumber) =>
  authProvider
    .signInWithPhoneNumber(phoneNumber)
    .then((confirmation) => ({ confirmation, error: null }))
    .catch((err) => {
      const error = {};
      switch (err.code) {
        case 'auth/captcha-check-failed':
          error.type = errorTypes.AUTH.LOGIN.CAPTCHA_FAIL;
          break;
        case 'auth/invalid-phone-number':
          error.type = errorTypes.AUTH.LOGIN.INVALID_PHONE;
          break;
        case 'auth/missing-phone-number':
          error.type = errorTypes.AUTH.LOGIN.MISSING_PHONE;
          break;
        case 'auth/user-disabled':
          error.type = errorTypes.AUTH.LOGIN.BLOCKED_USER;
          break;
        default:
          error.type = errorTypes.COMMON.INTERNAL_ERROR;
          break;
      }

      return { confirm: null, error };
    });

const otpAuth = (authProvider, otp) =>
  authProvider
    .confirm(otp)
    .then(({ phoneNumber, uid }) => ({ phoneNumber, uid, error: null }))
    .catch((err) => {
      const otpError = {};

      switch (err.code) {
        case 'auth/invalid-verification-code':
          otpError.type = errorTypes.AUTH.LOGIN.INVALID_OTP;
          break;
        case 'auth/missing-verification-code':
          otpError.type = errorTypes.AUTH.LOGIN.MISSING_OTP;
          break;
        default:
          otpError.type = errorTypes.COMMON.INTERNAL_ERROR;
          break;
      }

      return { phoneNumber: null, uid: null, otpError };
    });

function* loginWithPhoneSaga(action) {
  try {
    const { phoneNumber } = action.payload;

    const auth = yield select((state) => state.authReducer.auth);

    const { confirmation, error } = yield call(phoneAuth, auth, phoneNumber);

    if (error) {
      yield call(rejectPromiseAction, action, error);
    } else if (confirmation) {
      yield put({ type: PHONE_COMPLETE, payload: { confirmation } });
      yield call(resolvePromiseAction, action, 'Confirmation Received');
    }
  } catch (err) {
    console.log(err);
    yield call(rejectPromiseAction, action, {
      type: errorTypes.internalError,
      details: err.message || {},
    });
  }
}

function* otpSaga(action) {
  try {
    const { otp } = action.payload;

    const { confirmation, auth } = yield select((state) => ({
      confirmation: state.authReducer.authState.confirmation,
      auth: state.authReducer.auth,
    }));

    const { phoneNumber, uid, otpError } = yield call(
      otpAuth,
      confirmation,
      otp,
    );

    if (otpError) {
      yield call(rejectPromiseAction, action, otpError);
    } else if (phoneNumber && uid) {
      API.defaults.headers.common.authtoken = yield call(retrieveToken, auth);

      const { response, error } = yield call(
        requestAPI,
        '/patient/login',
        'POST',
        { _id: uid },
      );

      if (error) {
        yield call(rejectPromiseAction, action, error);
      } else if (response) {
        if (response.new) {
          yield put({ type: NEW_REGISTER, payload: { uid, phoneNumber } });
          yield call(resolvePromiseAction, action, {
            ...response,
            navigate: 'RegisterScreen',
          });
        } else {
          yield put({
            type: AUTH_COMPLETE,
            payload: { user: { ...response.user } },
          });
          yield call(resolvePromiseAction, action, {
            new: false,
            navigate: 'HomeScreen',
          });
        }
      }
    }
  } catch (err) {
    console.log(err);
    yield call(rejectPromiseAction, action, {
      type: errorTypes.internalError,
      details: err.message || {},
    });
  }
}

function* registerSaga(action) {
  try {
    const userData = action.payload;

    const { _id, phoneNumber } = yield select((state) => ({
      _id: state.authReducer.userData._id,
      phoneNumber: state.authReducer.userData.phoneNumber,
    }));

    const { response, error } = yield call(
      requestAPI,
      '/patient/register',
      'POST',
      { _id, phoneNumber, ...userData },
    );

    if (error) {
      yield call(rejectPromiseAction, action, error);
    } else if (response) {
      yield put({ type: AUTH_COMPLETE, payload: { ...response } });
      yield call(resolvePromiseAction, action, 'Register Done');
    }
  } catch (err) {
    console.log(err);
    yield call(rejectPromiseAction, action, {
      type: errorTypes.internalError,
      details: err.message || {},
    });
  }
}

export { loginWithPhoneSaga, otpSaga, registerSaga };
