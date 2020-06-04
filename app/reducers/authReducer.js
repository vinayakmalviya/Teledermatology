import {
  SET_AUTH,
  PHONE_COMPLETE,
  OTP_COMPLETE,
  NEW_REGISTER,
  AUTH_COMPLETE,
} from '../actions/authActions';

const initialState = {
  authLoaded: false,
  auth: {},
  userLoggedIn: false,
  userRegistered: false,
  authState: {},
  userData: {},
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_AUTH:
      return {
        ...state,
        authLoaded: true,
        auth: action.payload.auth,
      };
    case 'PHONE_LOGIN.TRIGGER':
      return {
        ...state,
        authState: {
          phoneNumber: action.payload,
        },
      };
    case PHONE_COMPLETE:
      return {
        ...state,
        authState: {
          ...state.authState,
          confirmation: action.payload.confirmation,
        },
      };
    case NEW_REGISTER:
      return {
        ...state,
        userLoggedIn: true,
        userData: {
          ...state.userData,
          _id: action.payload.uid,
          phoneNumber: action.payload.phoneNumber,
        },
      };
    case AUTH_COMPLETE:
      return {
        ...state,
        userLoggedIn: true,
        userRegistered: true,
        userData: {
          ...state.userData,
          ...action.payload.user,
        },
      };
    default:
      return state;
  }
};

export default reducer;
