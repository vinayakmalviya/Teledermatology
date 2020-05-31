import React, { useEffect, useMemo } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';

import auth from '@react-native-firebase/auth';

import { ScreenWrapper } from '../components';
import { loadingStyles } from './styles';

const LoadingScreen = ({
  authLoaded = false,
  languageLoaded = false,
  setAuth = () => {},
  setLanguage = () => {},
  setAppLoaded = () => {},
}) => {
  const styles = useMemo(loadingStyles(), []);

  useEffect(() => {
    setAuth(auth());
  }, [setAuth]);

  useEffect(() => {
    setLanguage('en');
  }, [setLanguage]);

  useEffect(() => {
    setAppLoaded();
  }, [authLoaded, languageLoaded, setAppLoaded]);

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    </ScreenWrapper>
  );
};

LoadingScreen.propTypes = {
  authLoaded: PropTypes.bool.isRequired,
  languageLoaded: PropTypes.bool.isRequired,
  setAuth: PropTypes.func.isRequired,
  setLanguage: PropTypes.func.isRequired,
  setAppLoaded: PropTypes.func.isRequired,
};

export default LoadingScreen;
