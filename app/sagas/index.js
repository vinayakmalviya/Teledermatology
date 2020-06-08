import { takeEvery } from 'redux-saga/effects';

import {
  loadUserDataSaga,
  loginWithPhoneSaga,
  otpSaga,
  registerSaga,
} from './authSagas';

export default function* rootSaga() {
  yield takeEvery('LOAD_USER_DATA.TRIGGER', loadUserDataSaga);
  yield takeEvery('PHONE_LOGIN.TRIGGER', loginWithPhoneSaga);
  yield takeEvery('OTP_CONFIRM.TRIGGER', otpSaga);
  yield takeEvery('REGISTER_USER.TRIGGER', registerSaga);
}
