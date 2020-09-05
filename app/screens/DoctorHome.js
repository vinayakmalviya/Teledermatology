import React, { useMemo, useEffect } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { connect } from 'react-redux';

import { ScreenWrapper, Caption, Loader } from '../components';
import EmptyIllustration from '../../assets/illustrations/EmptyIllustration.svg';

import useScreenDimensions from '../hooks/useScreenDimensions';
import { loadDoctorDataAction } from '../actions/infoActions';

const HomeScreen = ({ dataLoaded = true, loadData }) => {
  const { width } = useScreenDimensions();

  const header = useMemo(
    () => ({
      title: 'Home',
      actions: [{ icon: 'account-outline', onPress: () => alert('Account') }],
    }),
    [],
  );

  useEffect(() => {
    loadData && loadData();
  }, [loadData]);

  return (
    <ScreenWrapper {...{ header }} style={{ paddingHorizontal: 16 }}>
      <Loader loaded={dataLoaded}>
        {() => (
          <View
            style={{
              paddingHorizontal: 12,
              paddingVertical: 48,
              alignItems: 'center',
            }}>
            <EmptyIllustration
              width={width - 48}
              height={(width - 48) / 1.1386962552}
            />
            <Caption>No Appointments</Caption>
          </View>
        )}
      </Loader>
    </ScreenWrapper>
  );
};

HomeScreen.propTypes = {
  loadData: PropTypes.func.isRequired,
  dataLoaded: PropTypes.bool.isRequired,
  appointments: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      patientData: PropTypes.shape({
        _id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        age: PropTypes.number.isRequired,
        gender: PropTypes.string.isRequired,
        profilePic: PropTypes.string.isRequired,
      }).isRequired,
      status: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      time: PropTypes.string,
    }),
  ).isRequired,
};

const mapStateToProps = (state) => ({
  dataLoaded: state.infoReducer.dataLoaded,
  appointments: state.infoReducer.appointments,
});

const mapDispatchToProps = (dispatch) => ({
  loadData: () => dispatch(loadDoctorDataAction()),
});

export default connect(mapStateToProps, mapDispatchToProps)(HomeScreen);
