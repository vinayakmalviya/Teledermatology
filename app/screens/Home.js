import React, { useCallback } from 'react';
import { View, Image } from 'react-native';
import { FAB, useTheme, IconButton, Card, Text } from 'react-native-paper';

import {
  ScreenWrapper,
  Headline,
  Subheading,
  Caption,
  Button,
} from '../components';
import EmptyIllustration from '../../assets/illustrations/EmptyIllustration.svg';

import useScreenDimensions from '../hooks/useScreenDimensions';

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const formatDate = (date) => `${date.getDate()} ${monthNames[date.getMonth()]}`;

const HomeScreen = ({
  appointments = [
    {
      doctor: {
        name: 'Dr. Max Otwell',
        profile_pic: 'https://picsum.photos/id/177/200/200',
      },
      status: 'PENDING',
      date: new Date(),
    },
    {
      doctor: {
        name: 'Dr. Jane Doe',
        profile_pic: 'https://picsum.photos/id/237/200/200',
      },
      status: 'ACCEPTED',
      date: new Date(),
      time: '10:30 AM',
    },
    {
      doctor: {
        name: 'Dr. Paul Walker',
        profile_pic: 'https://picsum.photos/id/555/200/200',
      },
      status: 'REJECTED',
      date: new Date(),
    },
  ],
}) => {
  const theme = useTheme();
  const { width } = useScreenDimensions();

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
      {...{ renderFooter }}
      style={{
        paddingHorizontal: 12,
        paddingBottom: 56,
      }}>
      <>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Headline style={{ flexGrow: 1 }}>Home</Headline>
          <IconButton
            icon="account-outline"
            color="#696969"
            onPress={() => alert('Account')}
          />
        </View>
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
            <View style={{ paddingVertical: 12 }}>
              {appointments.map(({ doctor, status, date, time = null }) => (
                <Card
                  style={{
                    marginHorizontal: 2,
                    marginVertical: 4,
                    padding: 12,
                    borderRadius: 12,
                  }}>
                  <View style={{ flexDirection: 'row' }}>
                    <Image
                      style={{
                        borderRadius: 36,
                        width: 72,
                        height: 72,
                        marginRight: 12,
                      }}
                      source={{ uri: doctor.profile_pic }}
                    />
                    <View>
                      <Text style={{ fontSize: 18, marginBottom: 4 }}>
                        {doctor.name}
                      </Text>
                      <Text>
                        Status:{' '}
                        <Text
                          style={{
                            ...theme.fonts.medium,
                            color: {
                              PENDING: '#4B45B2',
                              ACCEPTED: '#00B090',
                              REJECTED: '#B00020',
                            }[status],
                          }}>
                          {status}
                        </Text>
                      </Text>
                      <Text>
                        Date: {formatDate(date).toUpperCase()}
                        {!!time && <Text>{', ' + time}</Text>}
                      </Text>
                    </View>
                  </View>
                </Card>
              ))}
            </View>
          </>
        )}
        <Button compact onPress={() => alert('Past Appointments')}>
          View Past Appointments
        </Button>
      </>
    </ScreenWrapper>
  );
};

export default HomeScreen;
