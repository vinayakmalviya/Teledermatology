import React, { useMemo } from 'react';
import { View } from 'react-native';

import { connect } from 'react-redux';

import { ScreenWrapper } from '../components';
import DoctorProfileEditForm from '../forms/DoctorProfileEdit';

import { registerStyles } from './styles';
import translate from '../locales/translate';
import useSnackbar from '../hooks/useSnackbar';

import { doctorProfileEditAction } from '../actions/infoActions';

const DoctorProfileEdit = ({ navigation, doctorProfileEdit, userData }) => {
  const header = useMemo(
    () => ({
      title: translate('profile.title'),
      backAction: navigation.goBack,
    }),
    [navigation],
  );

  const styles = useMemo(registerStyles(), []);
  const { Snackbar, showSnackbar } = useSnackbar();

  return (
    <ScreenWrapper {...{ header }}>
      <View style={styles.container}>
        <DoctorProfileEditForm
          onSubmit={doctorProfileEdit}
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
  doctorProfileEdit: (payload) => dispatch(doctorProfileEditAction(payload)),
});

export default connect(mapStateToProps, mapDispatchToProps)(DoctorProfileEdit);
