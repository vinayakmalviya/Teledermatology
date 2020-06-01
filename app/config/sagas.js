import { takeEvery, put, call, select } from 'redux-saga/effects';
import axios from 'axios';
import auth from '@react-native-firebase/auth';
import {
  implementPromiseAction,
  resolvePromiseAction,
  rejectPromiseAction,
} from '@adobe/redux-saga-promise';

// import API from './API';
import {
  AUTH_FAIL,
  AUTH_COMPLETE,
  PHONE_COMPLETE,
  OTP_COMPLETE,
} from '../actions/authActions';

const userRoute = (token, payload) =>
  axios({
    method: 'POST',
    url: '/patient/test',
    headers: { AuthToken: token },
    data: payload,
  })
    .then(({ status, data }) => ({ status, ...data }))
    .catch(({ message, response: { status } }) => ({ status, message }));

const retrieveToken = () =>
  auth()
    .currentUser.getIdToken(true)
    .then((token) => token)
    .catch((err) => alert(err));

const phoneAuth = (authProvider, phoneNumber) =>
  authProvider.signInWithPhoneNumber(phoneNumber);

const OTPAuth = (authProvider, otp) => authProvider.confirm(otp);

function* testSaga(action) {
  try {
    if (auth().currentUser) {
      const authToken = yield call(retrieveToken);

      const userData = { phone: action.phone, uid: action.uid };

      if (authToken) {
        const response = yield call(userRoute, authToken, userData);

        console.log(response);

        if (response.status === 200) {
          if (response.new) {
            // yield put({ type: AUTH_COMPLETE });
            yield call(action.resolve, { navigate: 'Register' });
          } else {
            yield call(action.resolve, { navigate: 'Home' });
          }
        } else if (response.status === 400) {
          yield put({ type: AUTH_FAIL });
          yield call(action.reject, { _error: response.message });
        }
      }
    }
  } catch (err) {
    console.log(err);
    yield call(action.reject, { _error: 'An unexpected error occurred' });
    yield put({ type: AUTH_FAIL });
  }
}

function* loginWithPhoneSaga(action) {
  try {
    const phoneNumber = action.payload;

    const authS = yield select((state) => state.authReducer.auth);

    const confirmation = yield call(phoneAuth, authS, phoneNumber);

    yield put({ type: PHONE_COMPLETE, payload: { confirmation } });
    yield call(resolvePromiseAction, action, 'Confirmation Received');
  } catch (err) {
    yield call(rejectPromiseAction, action, err);
  }
}

function* OTPSaga(action) {
  try {
    const OTP = action.payload;

    const confirmation = yield select(
      (state) => state.authReducer.authState.confirmation,
    );

    const { phoneNumber, uid } = yield call(OTPAuth, confirmation, OTP);

    yield put({ type: OTP_COMPLETE });
    yield call(resolvePromiseAction, action, { phoneNumber, uid });
  } catch (err) {
    yield call(rejectPromiseAction, action, err);
  }
}

export default function* rootSaga() {
  // yield takeEvery(OTP_CONFIRM, testSaga);
  yield takeEvery('PHONE_LOGIN.TRIGGER', loginWithPhoneSaga);
  yield takeEvery('OTP_CONFIRM.TRIGGER', OTPSaga);
}
