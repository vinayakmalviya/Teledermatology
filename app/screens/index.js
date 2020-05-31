import React from 'react';
import PropTypes from 'prop-types';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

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

export default Screens;
