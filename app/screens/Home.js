import React, { useCallback, useMemo, useEffect } from 'react';
import { View } from 'react-native';
import { FAB, useTheme } from 'react-native-paper';
import { connect } from 'react-redux';

import {
  ScreenWrapper,
  Subheading,
  Caption,
  Button,
  Loader,
  AppointmentCard,
} from '../components';
import EmptyIllustration from '../../assets/illustrations/EmptyIllustration.svg';

import useScreenDimensions from '../hooks/useScreenDimensions';
import { loadPatientDataAction } from '../actions/infoActions';

const HomeScreen = ({
  dataLoaded = true,
  doctors = [],
  appointments = [],
  loadData,
}) => {
  const theme = useTheme();
  const { width } = useScreenDimensions();

  console.log(doctors);

  const header = useMemo(
    () => ({
      title: 'Home',
      actions: [{ icon: 'account-outline', onPress: () => alert('Account') }],
    }),
    [],
  );

  const renderFooter = useCallback(
    () => (
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          margin: 16,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <FAB
          icon="plus"
          onPress={() => {
            alert('Appointment');
          }}
          label="New Appointment"
          theme={{ colors: { accent: theme.colors.primary } }}
        />
      </View>
    ),
    [theme.colors.primary],
  );

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <ScreenWrapper
      {...{ header, renderFooter }}
      style={{
        paddingHorizontal: 16,
        paddingBottom: 80,
      }}>
      <Loader loaded={dataLoaded}>
        {() => (
          <>
            {!appointments.length ? (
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
            ) : (
              <>
                <Subheading>Upcoming Appointments</Subheading>
                <View style={{ paddingVertical: 6 }}>
                  {appointments.map(({ id, doctorID, ...appointment }) => {
                    const doctor = doctors.find((d) => d._id === doctorID);
                    console.log(doctor);
                    return (
                      <AppointmentCard
                        key={id}
                        {...appointment}
                        doctor={doctor}
                      />
                    );
                  })}
                </View>
              </>
            )}
            <Button compact onPress={() => alert('Past Appointments')}>
              View Past Appointments
            </Button>
          </>
        )}
      </Loader>
    </ScreenWrapper>
  );
};

const mapStateToProps = (state) => ({
  dataLoaded: state.infoReducer.dataLoaded,
  doctors: state.infoReducer.doctors,
  appointments: state.infoReducer.appointments,
});

const mapDispatchToProps = (dispatch) => ({
  loadData: () => dispatch(loadPatientDataAction()),
});

export default connect(mapStateToProps, mapDispatchToProps)(HomeScreen);
