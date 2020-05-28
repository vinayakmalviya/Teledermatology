import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';

import auth from '@react-native-firebase/auth';
import {
  ScreenWrapper,
  Title,
  Tagline,
  Headline,
  Button,
  TextInput,
} from '../components';

import translate from '../locales/translate';

import LoginIllustration from '../../assets/illustrations/LoginIllustration.svg';
import useScreenDimensions from '../hooks/useScreenDimensions';

const Login = ({ navigation }) => {
  const { width } = useScreenDimensions();

  const [phoneNumber, setPhoneNumber] = useState('+91');

  const sendOTP = () => {
    auth()
      .signInWithPhoneNumber(phoneNumber)
      .then((confirmation) => {
        navigation.push('LoginOTP', { confirmation, phoneNumber });
      })
      .catch((err) => alert(err));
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

export default Login;
