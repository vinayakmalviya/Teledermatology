import React, { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { FAB, useTheme } from 'react-native-paper';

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

const HomeScreen = ({
  dataLoaded = true,
  doctors = [
    {
      id: 'd1',
      name: 'Dr. Max Otwell',
      profile_pic: 'https://picsum.photos/id/177/200/200',
      institution: 'Somaiya Hospital',
      post: 'Dermatologist',
    },
    {
      id: 'd2',
      name: 'Dr. Jane Doe',
      profile_pic: 'https://picsum.photos/id/237/200/200',
      institution: 'Somaiya Hospital',
      post: 'Dermatologist',
    },
  ],
  appointments = [
    {
      id: 'a1',
      doctorId: 'd1',
      status: 'PENDING',
      date: new Date(),
    },
    {
      id: 'a2',
      doctorId: 'd2',
      status: 'ACCEPTED',
      date: new Date(),
      time: '10:30 AM',
    },
    {
      id: 'a3',
      doctorId: 'd1',
      status: 'REJECTED',
      date: new Date(),
    },
  ],
}) => {
  const theme = useTheme();
  const { width } = useScreenDimensions();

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
                  {appointments.map(({ id, doctorId, ...appointment }) => {
                    const doctor = doctors.find((d) => d.id === doctorId);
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

export default HomeScreen;
