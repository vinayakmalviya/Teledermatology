import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';

import { connect } from 'react-redux';

import { ScreenWrapper } from '../components';
import ProfileEditForm from '../forms/PatientProfileEdit';

import { registerStyles } from './styles';
import translate from '../locales/translate';
import useSnackbar from '../hooks/useSnackbar';

const PatientProfileEditScreen = ({ navigation, registerUser, userData }) => {
  const styles = useMemo(registerStyles(), []);
  const { Snackbar, showSnackbar } = useSnackbar();

  const header = useMemo(
    () => ({
      title: translate('profile.title'),
      backAction: navigation.goBack,
    }),
    [navigation],
  );

  return (
    <ScreenWrapper {...{ header }}>
      <View style={styles.container}>
        <ProfileEditForm
          onSubmit={registerUser}
          onSubmitFail={showSnackbar}
          userData={userData}
        />
      </View>
      <Snackbar />
    </ScreenWrapper>
  );
};

const mapStateToProps = (state) => ({
  userData: state.authReducer.userData,
});

export default connect(mapStateToProps)(PatientProfileEditScreen);
