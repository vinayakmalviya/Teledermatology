import React, { useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';

import auth from '@react-native-firebase/auth';
import { withFormik } from 'formik';
import * as yup from 'yup';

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
import useScreenDimensions from '../hooks/useScreenDimensions';
import translate from '../locales/translate';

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
    values: { phoneNumber },
    dirty,
  }) => {
    const sendOTP = useCallback(() => {
      setSubmitting(true);
      auth()
        .signInWithPhoneNumber(phoneNumber.replace(/\s+/g, ''))
        .then((confirmation) => {
          navigation.push('LoginOTPScreen', { confirmation, phoneNumber });
        })
        .catch((err) => {
          alert(err);
        })
        .finally(() => {
          setSubmitting(false);
        });
    }, [navigation, phoneNumber, setSubmitting]);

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

const LoginScreen = ({ navigation }) => {
  const { width } = useScreenDimensions();
  const styles = useMemo(loginStyles({ width }), [width]);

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
        <LoginForm styles={styles} navigation={navigation} />
      </View>
    </ScreenWrapper>
  );
};

LoginScreen.propTypes = {
  navigation: PropTypes.shape({
    navigate: PropTypes.func.isRequired,
  }).isRequired,
};

export default LoginScreen;
