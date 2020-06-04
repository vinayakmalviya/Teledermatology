import { takeEvery, put, call, select } from 'redux-saga/effects';
import {
  resolvePromiseAction,
  rejectPromiseAction,
} from '@adobe/redux-saga-promise';

import API from './API';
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
            type: errorTypes.internalError,
            message: data.message,
            details: data.details || {},
          };
          break;
        case 500:
          error = {
            type: errorTypes.serverError,
            message: data.message,
            details: data.details || {},
          };
          break;
        case 422:
          error = {
            type: errorTypes.validateError,
            message: 'Invalid data sent',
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
            type: errorTypes.networkError,
            message: 'Please check your network connection and try again.',
            details: {},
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
  authProvider.signInWithPhoneNumber(phoneNumber);

const otpAuth = (authProvider, otp) => authProvider.confirm(otp);

function* loginWithPhoneSaga(action) {
  try {
    const phoneNumber = action.payload;

    const auth = yield select((state) => state.authReducer.auth);

    const confirmation = yield call(phoneAuth, auth, phoneNumber);

    yield put({ type: PHONE_COMPLETE, payload: { confirmation } });
    yield call(resolvePromiseAction, action, 'Confirmation Received');
  } catch (err) {
    console.log(err);
    yield call(rejectPromiseAction, action, {
      type: errorTypes.internalError,
      message: 'Some internal error occurred. Please try again later',
      details: err.message || {},
    });
  }
}

function* otpSaga(action) {
  try {
    const OTP = action.payload;

    const { confirmation, auth } = yield select((state) => ({
      confirmation: state.authReducer.authState.confirmation,
      auth: state.authReducer.auth,
    }));

    const { phoneNumber, uid } = yield call(otpAuth, confirmation, OTP);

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
  } catch (err) {
    console.log(err);
    yield call(rejectPromiseAction, action, {
      type: errorTypes.internalError,
      message: 'Some internal error occurred. Please try again later',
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

    console.log(phoneNumber);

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
      message: 'Some internal error occurred. Please try again later',
      details: err.message || {},
    });
  }
}

export default function* rootSaga() {
  yield takeEvery('PHONE_LOGIN.TRIGGER', loginWithPhoneSaga);
  yield takeEvery('OTP_CONFIRM.TRIGGER', otpSaga);
  yield takeEvery('REGISTER_USER.TRIGGER', registerSaga);
}
