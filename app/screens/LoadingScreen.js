import React, { useEffect, useMemo } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { connect } from 'react-redux';

import { ScreenWrapper } from '../components';
import { loadingStyles } from './styles';

import { setAppLoadedAction } from '../actions/localeActions';

const LoadingScreen = ({ authLoaded, languageLoaded, setAppLoaded }) => {
  const styles = useMemo(loadingStyles(), []);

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
  setAppLoaded: PropTypes.func.isRequired,
};

const mapStateToProps = (state) => ({
  authLoaded: state.authReducer.authLoaded,
  languageLoaded: state.localeReducer.languageLoaded,
});

const mapDispatchToProps = (dispatch) => ({
  setAppLoaded: () => dispatch(setAppLoadedAction()),
});

export default connect(mapStateToProps, mapDispatchToProps)(LoadingScreen);
