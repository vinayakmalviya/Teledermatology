import React from 'react';
import { Text } from 'react-native';
import PropTypes from 'prop-types';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Login from './Login';
import LoginOTP from './LoginOTP';
import Register from './Register';
import Home from './Home';

const Stack = createStackNavigator();

const Screens = ({
  appLoaded = false,
  userLoggedIn = false,
  userRegistered = false,
}) => (
  <NavigationContainer>
    {!appLoaded ? (
      <Text>Loading</Text>
    ) : !userLoggedIn ? (
      <Stack.Navigator headerMode="None">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="LoginOTP" component={LoginOTP} />
      </Stack.Navigator>
    ) : !userRegistered ? (
      <Register />
    ) : (
      <Home />
    )}
  </NavigationContainer>
);

Screens.propTypes = {
  appLoaded: PropTypes.bool.isRequired,
  userLoggedIn: PropTypes.bool.isRequired,
  userRegistered: PropTypes.bool.isRequired,
};

export default Screens;
