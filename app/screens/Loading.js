import React, { useEffect, useMemo } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { connect } from 'react-redux';

import auth from '@react-native-firebase/auth';
import initializeTranslations from '../locales/initialize';

import { ScreenWrapper } from '../components';
import { loadingStyles } from './styles';

import {
  setAuthAction,
  setUserDataLoadedAction,
  loadUserDataAction,
} from '../actions/authActions';
import {
  setLanguageAction,
  setAppLoadedAction,
} from '../actions/localeActions';

const LoadingScreen = ({
  authLoaded,
  languageLoaded,
  userDataLoaded,
  setAuth,
  setLanguage,
  loadUserData,
  setUserDataLoaded,
  setAppLoaded,
}) => {
  const styles = useMemo(loadingStyles(), []);

  useEffect(() => {
    setAuth(auth());
  }, [setAuth]);

  useEffect(() => {
    initializeTranslations().then(setLanguage);
  }, [setLanguage]);

  useEffect(() => {
    authLoaded && languageLoaded && setAppLoaded();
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

const mapStateToProps = (state) => ({
  authLoaded: state.authReducer.authLoaded,
  languageLoaded: state.localeReducer.languageLoaded,
  userDataLoaded: state.authReducer.userDataLoaded,
});

const mapDispatchToProps = (dispatch) => ({
  setAuth: (payload) => dispatch(setAuthAction(payload)),
  setLanguage: (payload) => dispatch(setLanguageAction(payload)),
  setAppLoaded: () => dispatch(setAppLoadedAction()),
  loadUserData: () => dispatch(loadUserDataAction()),
  setUserDataLoaded: () => dispatch(setUserDataLoadedAction()),
});

export default connect(mapStateToProps, mapDispatchToProps)(LoadingScreen);
