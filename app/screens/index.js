import React from 'react';
import PropTypes from 'prop-types';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { connect } from 'react-redux';

import LoginScreen from './LoginScreen';
import LoginOTPScreen from './LoginOTPScreen';
import RegisterScreen from './RegisterScreen';
import HomeScreen from './HomeScreen';
import LoadingScreen from './LoadingScreen';

const Stack = createStackNavigator();

const Screens = ({
  appLoaded = false,
  userLoggedIn = false,
  userRegistered = false,
}) => (
  <NavigationContainer>
    {!appLoaded ? (
      <LoadingScreen />
    ) : !userLoggedIn ? (
      <Stack.Navigator headerMode="None">
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="LoginOTPScreen" component={LoginOTPScreen} />
      </Stack.Navigator>
    ) : !userRegistered ? (
      <RegisterScreen />
    ) : (
      <HomeScreen />
    )}
  </NavigationContainer>
);

Screens.propTypes = {
  appLoaded: PropTypes.bool.isRequired,
  userLoggedIn: PropTypes.bool.isRequired,
  userRegistered: PropTypes.bool.isRequired,
};

const mapStateToProps = (state) => ({
  appLoaded: state.localeReducer.appLoaded,
  userLoggedIn: state.authReducer.userLoggedIn,
  userRegistered: state.authReducer.userRegistered,
});

export default connect(mapStateToProps)(Screens);
