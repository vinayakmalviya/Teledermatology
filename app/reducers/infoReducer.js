import { PATIENT_DATA_LOADED } from '../actions/infoActions';

const initialState = {
  dataLoaded: false,
  appointments: [],
  doctors: [],
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case PATIENT_DATA_LOADED:
      return {
        ...state,
        dataLoaded: true,
        appointments: action.payload.appointments,
        doctors: action.payload.doctors,
      };
    default:
      return state;
  }
};

export default reducer;
