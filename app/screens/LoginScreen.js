import React, { useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';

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
} from '../components';
import LoginIllustration from '../../assets/illustrations/LoginIllustration.svg';

import { loginStyles } from './styles';
import translate from '../locales/translate';
import useScreenDimensions from '../hooks/useScreenDimensions';
import useSnackbar from '../hooks/useSnackbar';

import { loginWithPhoneAction } from '../actions/authActions';

const LoginForm = withFormik({
  displayName: 'LoginForm',
  mapPropsToValues: () => ({
    phoneNumber: '+91 ',
  }),
  validationSchema: yup.object().shape({
    phoneNumber: yup
      .string()
      .required()
      .matches(/^\+(\d\s?){12}$/g),
  }),
})(
  ({
    styles,
    navigation,
    isSubmitting,
    setSubmitting,
    isValid,
    values,
    dirty,
    submitAction,
    showSnackbar,
  }) => {
    const sendOTP = useCallback(() => {
      setSubmitting(true);
      submitAction({ phoneNumber: values.phoneNumber.replace(/\s+/g, '') })
        .then(() => navigation.navigate('LoginOTPScreen'))
        .catch((err) => showSnackbar(JSON.stringify(err)))
        .finally(() => setSubmitting(false));
    }, [submitAction, values, setSubmitting, navigation, showSnackbar]);

    return (
      <View>
        <View style={styles.inputGroup}>
          <Headline>{translate('login.phoneNumberLabel')}</Headline>
          <TextInput
            name="phoneNumber"
            placeholder={translate('login.phoneNumberPlaceholder')}
            disabled={isSubmitting}
            textContentType="telephoneNumber"
            keyboardType="phone-pad"
            autoCompleteType="tel"
            maxLength={25}
            returnKeyType="done"
          />
        </View>
        <Button
          onPress={sendOTP}
          mode="contained"
          loading={isSubmitting}
          disabled={!dirty || !isValid || isSubmitting}>
          {isSubmitting ? '' : translate('login.continueButtonText')}
        </Button>
      </View>
    );
  },
);

const LoginScreen = ({ navigation, loginWithPhoneNumber }) => {
  const { width } = useScreenDimensions();
  const styles = useMemo(loginStyles({ width }), [width]);
  const { Snackbar, showSnackbar } = useSnackbar();

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <Title>{translate('app.name')}</Title>
          <Tagline>{translate('app.tagLine')}</Tagline>
        </View>
        <View style={styles.illustrationContainer}>
          <LoginIllustration {...styles.illustration} />
        </View>
        <LoginForm
          styles={styles}
          navigation={navigation}
          submitAction={loginWithPhoneNumber}
          showSnackbar={showSnackbar}
        />
      </View>
      <Snackbar />
    </ScreenWrapper>
  );
};

LoginScreen.propTypes = {
  navigation: PropTypes.shape({
    navigate: PropTypes.func.isRequired,
  }).isRequired,
};

const mapDispatchToProps = (dispatch) => ({
  loginWithPhoneNumber: (phoneNumber) =>
    dispatch(loginWithPhoneAction(phoneNumber)),
});

export default connect(null, mapDispatchToProps)(LoginScreen);
