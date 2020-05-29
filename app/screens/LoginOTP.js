import React, { useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { View, Alert } from 'react-native';

import { Field, reduxForm } from 'redux-form';

import {
  ScreenWrapper,
  Title,
  Tagline,
  Headline,
  Button,
  ReduxCompatTextInput,
} from '../components';
import OTPIllustration from '../../assets/illustrations/OTPIllustration.svg';

import { loginStyles } from './styles';
import translate from '../locales/translate';
import useScreenDimensions from '../hooks/useScreenDimensions';

import { otpConfirm } from '../actions/authActions';

const LoginOTP = ({
  navigation,
  route: {
    params: { confirmation },
  },
  handleSubmit,
  submitting,
}) => {
  // Set up styling
  const { width } = useScreenDimensions();

  const styles = useMemo(loginStyles({ width }), [width]);

  // Set up functionality
  const confirmOTP = useCallback(
    async (values, dispatch) => {
      try {
        const { phoneNumber, uid } = await confirmation.confirm(values.otp);

        return new Promise((resolve, reject) => {
          dispatch(otpConfirm(phoneNumber, uid, resolve, reject));
          navigation.navigate('Home');
        });
      } catch (err) {
        console.log(err);
      }
    },
    [confirmation, navigation],
  );

  // Render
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
        <View>
          <View style={styles.inputGroup}>
            <Headline>{translate('otp.otpLabel')}</Headline>
            <Field
              name="otp"
              component={ReduxCompatTextInput}
              placeholder={translate('otp.otpPlaceholder')}
              textContentType="oneTimeCode"
              keyboardType="number-pad"
              maxLength={6}
              returnKeyType="done"
            />
          </View>
          <Button mode="contained" onPress={handleSubmit(confirmOTP)}>
            {translate('otp.loginButtonText')}
          </Button>
        </View>
      </View>
    </ScreenWrapper>
  );
};

LoginOTP.propTypes = {
  navigation: PropTypes.shape({
    navigate: PropTypes.func.isRequired,
  }).isRequired,
  route: PropTypes.shape({
    params: PropTypes.shape({
      confirmation: PropTypes.shape({
        confirm: PropTypes.func.isRequired,
      }).isRequired,
    }).isRequired,
  }).isRequired,
  handleSubmit: PropTypes.func.isRequired,
  submitting: PropTypes.bool.isRequired,
};

export default reduxForm({
  form: 'otpForm',
  initialValues: {
    otp: '',
  },
  onSubmitSuccess: (result, _dispatch, props) => {
    props.navigation.navigate(result.navigate);
  },
  onSubmitFail: (_errors, _dispatch, submitError, _props) => {
    Alert.alert('LoginOTP Error', submitError._error);
  },
})(LoginOTP);
