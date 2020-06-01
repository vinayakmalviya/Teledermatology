import React, { useCallback, useMemo, useState } from 'react';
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
} from '../components';
import OTPIllustration from '../../assets/illustrations/OTPIllustration.svg';

import { loginStyles } from './styles';
import translate from '../locales/translate';
import useScreenDimensions from '../hooks/useScreenDimensions';

import { otpAction } from '../actions/authActions';

const LoginOTPForm = withFormik({
  displayName: 'LoginOTPForm',
  mapPropsToValues: () => ({
    otp: '',
  }),
  validationSchema: yup.object().shape({
    otp: yup
      .string()
      .required()
      .length(6)
      .matches(/^(\d){6}$/g),
  }),
})(
  ({
    styles,
    confirmation,
    showSnackbar,
    isSubmitting,
    setSubmitting,
    isValid,
    values: { otp },
    dirty,
  }) => {
    const confirmOTP = useCallback(() => {
      setSubmitting(true);
      confirmation(otp)
        .then(({ phoneNumber, uid }) => {
          alert(`Done \n${phoneNumber}\n${uid}`);
        })
        .catch(() => {
          showSnackbar();
        })
        .finally(() => {
          setSubmitting(false);
        });
    }, [confirmation, showSnackbar, setSubmitting, otp]);

    return (
      <View>
        <View style={styles.inputGroup}>
          <Headline>{translate('otp.otpLabel')}</Headline>
          <TextInput
            name="otp"
            placeholder={translate('otp.otpPlaceholder')}
            disabled={isSubmitting}
            textContentType="oneTimeCode"
            keyboardType="number-pad"
            maxLength={6}
            returnKeyType="done"
          />
        </View>
        <Button
          onPress={confirmOTP}
          mode="contained"
          loading={isSubmitting}
          disabled={!dirty || !isValid || isSubmitting}>
          {isSubmitting ? '' : translate('otp.loginButtonText')}
        </Button>
      </View>
    );
  },
);

const LoginOTPScreen = ({ navigation, confirmOTP }) => {
  const { width } = useScreenDimensions();
  const styles = useMemo(loginStyles({ width }), [width]);

  const [snackbarVisible, setSnackBarVisible] = useState(false);

  const showSnackbar = useCallback(() => setSnackBarVisible(true), []);
  const handleSnackbarDismiss = useCallback(
    () => setSnackBarVisible(false),
    [],
  );

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View>
          <Title>{translate('app.name')}</Title>
          <Tagline>{translate('app.tagLine')}</Tagline>
        </View>
        <View style={styles.illustrationContainer}>
          <OTPIllustration {...styles.illustration} />
        </View>
        <LoginOTPForm
          styles={styles}
          confirmation={confirmOTP}
          showSnackbar={showSnackbar}
        />
      </View>
      <Snackbar
        visible={snackbarVisible}
        onDismiss={handleSnackbarDismiss}
        duration={Snackbar.DURATION_SHORT}>
        {translate('otp.loginError')}
      </Snackbar>
    </ScreenWrapper>
  );
};

LoginOTPScreen.propTypes = {
  navigation: PropTypes.shape({
    navigate: PropTypes.func.isRequired,
  }).isRequired,
};

const mapDispatchToProps = (dispatch) => ({
  confirmOTP: (OTP) => dispatch(otpAction(OTP)),
});

export default connect(null, mapDispatchToProps)(LoginOTPScreen);
