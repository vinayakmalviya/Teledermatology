import React, { useMemo } from 'react';
import { View } from 'react-native';

import { connect } from 'react-redux';

import { ScreenWrapper } from '../components';
import ProfileEditForm from '../forms/PatientProfileEdit';

import { registerStyles } from './styles';
import translate from '../locales/translate';
import useSnackbar from '../hooks/useSnackbar';

import { patientProfileEditAction } from '../actions/infoActions';

const PatientProfileEditScreen = ({
  navigation,
  patientProfileEdit,
  userData,
}) => {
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
          onSubmit={patientProfileEdit}
          onSubmitFail={showSnackbar}
          onSubmitSuccess={navigation.goBack}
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

const mapDispatchToProps = (dispatch) => ({
  patientProfileEdit: (payload) => dispatch(patientProfileEditAction(payload)),
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PatientProfileEditScreen);
