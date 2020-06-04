import { takeEvery } from 'redux-saga/effects';

import { loginWithPhoneSaga, otpSaga, registerSaga } from './authSagas';

export default function* rootSaga() {
  yield takeEvery('PHONE_LOGIN.TRIGGER', loginWithPhoneSaga);
  yield takeEvery('OTP_CONFIRM.TRIGGER', otpSaga);
  yield takeEvery('REGISTER_USER.TRIGGER', registerSaga);
}
