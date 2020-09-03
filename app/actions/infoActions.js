import { createPromiseAction } from '@adobe/redux-saga-promise';

export const PATIENT_DATA_LOADED = 'PATIENT_DATA_LOADED';
export const loadPatientDataAction = createPromiseAction('LOAD_PATIENT_DATA');
