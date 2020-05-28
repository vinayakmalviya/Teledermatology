import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { View, StyleSheet, Alert } from 'react-native';

import { Field, reduxForm } from 'redux-form';
import {
  ScreenWrapper,
  Title,
  Tagline,
  Headline,
  Button,
  ReduxCompatTextInput,
} from '../components';

import { otpConfirm } from '../actions/authActions';

import translate from '../locales/translate';

import OTPIllustration from '../../assets/illustrations/OTPIllustration.svg';
import useScreenDimensions from '../hooks/useScreenDimensions';

const LoginOTP = ({
  navigation,
  route: {
    params: { confirmation, phoneNumber },
  },
  handleSubmit,
  submitting,
}) => {
  const { width } = useScreenDimensions();

  const confirmOTP = async (values, dispatch) => {
    try {
      const response = await confirmation.confirm(values.otp);

      return new Promise((resolve, reject) => {
        dispatch(
          otpConfirm(response.phoneNumber, response.uid, resolve, reject),
        );
        navigation.navigate('Home');
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <ScreenWrapper>
      <View
        style={{
          justifyContent: 'space-between',
          flexGrow: 1,
        }}>
        <View style={{ paddingHorizontal: 8 }}>
          <Title>{translate('app.name')}</Title>
          <Tagline>{translate('app.tagLine')}</Tagline>
        </View>
        <View style={{ paddingVertical: 12 }}>
          <OTPIllustration width={width - 32} />
        </View>
        <View>
          <Headline>{phoneNumber}</Headline>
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
          <Button onPress={handleSubmit(confirmOTP)} mode="contained">
            {translate('otp.loginButtonText')}
          </Button>
        </View>
      </View>
    </ScreenWrapper>
  );
};

LoginOTP.propTypes = {
  navigation: PropTypes.objectOf(PropTypes.func),
};

export default reduxForm({
  form: 'otpForm',
  initialValues: {
    otp: '123456',
  },
  onSubmitSuccess: (result, dispatch, props) => {
    props.navigation.navigate(result.navigate);
  },
  onSubmitFail: (errors, dispatch, submitError, props) => {
    Alert.alert('LoginOTP Error', submitError._error);
  },
})(LoginOTP);
