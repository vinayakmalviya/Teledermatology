import React, { useEffect } from 'react';
import { View, StyleSheet, StatusBar, SafeAreaView } from 'react-native';
import { Title, Button } from 'react-native-paper';
import auth from '@react-native-firebase/auth';
import { connect } from 'react-redux';
import { registerUserAction } from '../actions/authActions';

const styles = StyleSheet.create({});

const RegisterScreen = (props) => {
  useEffect(() =>
    auth().onAuthStateChanged((user) => {
      if (!user) {
        props.navigation.navigate('LoginScreen');
      }
    }),
  );

  const handleSignOut = () => {
    auth()
      .signOut()
      .then(() => props.navigation.navigate('LoginScreen'))
      .catch((err) => alert(err));
  };

  const handleErrorTesting = () => {
    props
      .registerUser({ phone: '1234567890' })
      .then((value) => {
        alert('Then: ', JSON.stringify(value));
        console.log('THen ki value', value);
      })
      .catch((err) => {
        alert('Catch: ', JSON.stringify(err));
        console.log('catch ki value', err);
      });
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        marginTop: 16,
        marginHorizontal: 16,
      }}>
      <StatusBar animated backgroundColor="#FFFFFF" barStyle="dark-content" />
      <Title>Register</Title>
      <Button mode="contained" onPress={handleSignOut}>
        Sign Out
      </Button>
      <Button mode="contained" onPress={handleErrorTesting}>
        Error Testing
      </Button>
    </SafeAreaView>
  );
};

const mapDispatchToProps = (dispatch) => ({
  registerUser: (payload) => dispatch(registerUserAction(payload)),
});

export default connect(null, mapDispatchToProps)(RegisterScreen);
