import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';

import { connect } from 'react-redux';

import { ScreenWrapper, Title, Tagline } from '../components';
import DoctorProfileEditForm from '../forms/DoctorProfileEdit';

import { registerStyles } from './styles';
import translate from '../locales/translate';
import useSnackbar from '../hooks/useSnackbar';

import { registerUserAction } from '../actions/authActions';

const DoctorProfileEdit = ({ registerUser, navigation }) => {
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
          onSubmit={registerUser}
          onSubmitFail={showSnackbar}
        />
      </View>
      <Snackbar />
    </ScreenWrapper>
  );
};

DoctorProfileEdit.propTypes = {
  registerUser: PropTypes.func.isRequired,
};

const mapDispatchToProps = (dispatch) => ({
  registerUser: (payload) => dispatch(registerUserAction(payload)),
});

export default connect(null, mapDispatchToProps)(DoctorProfileEdit);
