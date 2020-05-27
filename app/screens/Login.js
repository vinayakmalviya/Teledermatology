import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { View, StyleSheet, Alert } from 'react-native';

import auth from '@react-native-firebase/auth';
import { Field, reduxForm } from 'redux-form';
import {
  ScreenWrapper,
  Title,
  Tagline,
  Headline,
  Button,
  TextInput,
} from '../components';

import { otpConfirm } from '../actions/authActions';

import translate from '../locales/translate';
import useForceUpdate from '../hooks/useForceUpdate';

import LoginIllustration from '../../assets/illustrations/LoginIllustration.svg';
import useScreenDimensions from '../hooks/useScreenDimensions';

const Login = (props) => {
  const { width } = useScreenDimensions();

  const forceUpdate = useForceUpdate();
  const [phoneNumber, setPhoneNumber] = useState('+916969420420');

  const [confirm, setConfirm] = useState(null);

  useEffect(() => {
    forceUpdate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendOTP = () => {
    auth()
      .signInWithPhoneNumber(phoneNumber)
      .then(setConfirm)
      .catch((err) => alert(err));
  };

  const confirmOTP = async (values, dispatch) => {
    try {
      const response = await confirm.confirm(values.otp);

      return new Promise((resolve, reject) => {
        dispatch(
          otpConfirm(response.phoneNumber, response.uid, resolve, reject),
        );
      });
    } catch (err) {
      console.log(err);
    }
  };

  const { handleSubmit, submitting } = props;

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
          <LoginIllustration width={width - 32} />
        </View>
        <View>
          <Headline>{translate('login.phoneNumberLabel')}</Headline>
          <TextInput
            placeholder={translate('login.phoneNumberPlaceholder')}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            textContentType="telephoneNumber"
            keyboardType="phone-pad"
            autoCompleteType="tel"
            maxLength={13}
            returnKeyType="done"
          />
          <Button onPress={sendOTP} mode="contained">
            {translate('login.continueButtonText')}
          </Button>
        </View>
      </View>
    </ScreenWrapper>
  );
};

Login.propTypes = {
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
    Alert.alert('Login Error', submitError._error);
  },
})(Login);
