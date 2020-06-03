import React, { useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { Snackbar } from 'react-native-paper';

import { withFormik } from 'formik';
import * as yup from 'yup';
import { connect } from 'react-redux';

import {
  ScreenWrapper,
  Title,
  Tagline,
  Headline,
  Button,
  TextInput,
  Picker,
  DateTimePicker,
  ChippedTextInput,
} from '../components';

import { registerStyles } from './styles';
import translate from '../locales/translate';
import useSnackbar from '../hooks/useSnackbar';

import { registerUserAction } from '../actions/authActions';

const today = new Date();
const initialDate = new Date(1900, 0, 2);

const RegisterForm = withFormik({
  displayName: 'RegisterForm',
  mapPropsToValues: () => ({
    fullName: '',
    dob: new Date(),
    gender: 'male',
    email: '',
    diseases: [],
  }),
  validationSchema: yup.object().shape({
    fullName: yup
      .string()
      .required()
      .matches(/^([a-zA-Z]{3,30}\s*)+$/g),
    dob: yup.date().min(initialDate).max(today).required(),
    gender: yup.mixed().oneOf(['male', 'female']).required(),
    email: yup.string().email(),
    diseases: yup.array().of(yup.string()),
  }),
})(
  ({
    styles,
    registerUser,
    showSnackbar,
    isSubmitting,
    setSubmitting,
    isValid,
    values,
    dirty,
  }) => {
    const handleRegister = useCallback(() => {
      setSubmitting(true);
      registerUser(values)
        .then(() => {
          alert('Hello');
        })
        .catch(() => {
          showSnackbar();
        })
        .finally(() => {
          setSubmitting(false);
        });
    }, [registerUser, values, showSnackbar, setSubmitting]);

    return (
      <View>
        <View style={styles.inputGroup}>
          <Headline>{translate('register.formTitle')}</Headline>
          <TextInput
            name="fullName"
            label={translate('register.fullNameLabel')}
            placeholder={translate('register.fullNamePlaceholder')}
            disabled={isSubmitting}
            maxLength={100}
            textContentType="name"
            autoCompleteType="name"
            autoCapitalize="words"
            returnKeyType="next"
          />
          <View style={styles.inputRow}>
            <DateTimePicker
              style={styles.inputRowLeft}
              name="dob"
              label={translate('register.dobLabel')}
              disabled={isSubmitting}
              maximumDate={today}
              minimumDate={initialDate}
            />
            <Picker
              style={styles.inputRowRight}
              name="gender"
              label={translate('register.genderLabel')}
              disabled={isSubmitting}
              items={[
                { value: 'male', label: 'Male' },
                { value: 'female', label: 'Female' },
              ]}
            />
          </View>
          <TextInput
            name="email"
            label={translate('register.emailLabel')}
            placeholder={translate('register.emailPlaceholder')}
            disabled={isSubmitting}
            textContentType="emailAddress"
            keyboardType="email-address"
            autoCompleteType="email"
            returnKeyType="next"
          />
          <ChippedTextInput
            name="diseases"
            label={translate('register.diseasesLabel')}
            placeholder={translate('register.diseasesPlaceholder')}
            disabled={isSubmitting}
          />
        </View>
        <Button
          onPress={handleRegister}
          mode="contained"
          loading={isSubmitting}
          disabled={!dirty || !isValid || isSubmitting}>
          {isSubmitting ? '' : translate('register.registerButtonText')}
        </Button>
      </View>
    );
  },
);

const RegisterScreen = ({ registerUser }) => {
  const styles = useMemo(registerStyles(), []);
  const {
    snackbarVisible,
    showSnackbar,
    handleSnackbarDismiss,
  } = useSnackbar();

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <Title>{translate('app.name')}</Title>
          <Tagline>{translate('app.tagLine')}</Tagline>
        </View>
        <RegisterForm
          styles={styles}
          registerUser={registerUser}
          showSnackbar={showSnackbar}
        />
      </View>
      <Snackbar
        visible={snackbarVisible}
        onDismiss={handleSnackbarDismiss}
        duration={Snackbar.DURATION_SHORT}>
        Could not log in.
      </Snackbar>
    </ScreenWrapper>
  );
};

RegisterScreen.propTypes = {
  registerUser: PropTypes.func.isRequired,
};

const mapDispatchToProps = (dispatch) => ({
  registerUser: (payload) => dispatch(registerUserAction(payload)),
});

export default connect(null, mapDispatchToProps)(RegisterScreen);
