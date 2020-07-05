import React, { memo } from 'react';
import { View } from 'react-native';
import { Card, Avatar, Text, Divider, useTheme } from 'react-native-paper';

const monthNames = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
];

const AppointmentCard = memo(({ id, doctor, status, date, time = null }) => {
  const theme = useTheme();
  return (
    <Card
      key={id}
      style={{
        marginVertical: 4,
      }}
      theme={{ roundness: 8 }}>
      <Card.Title
        left={(props) => (
          <Avatar.Image {...props} source={{ uri: doctor.profile_pic }} />
        )}
        title={doctor.name}
        subtitle={`${doctor.institution}, ${doctor.post}`}
      />
      <Divider />
      <View style={{ padding: 12 }}>
        <Text>
          Status:{' '}
          <Text
            style={{
              ...theme.fonts.medium,
              color: theme.colors.status[status],
            }}>
            {status}
          </Text>
        </Text>
        <Text>
          Date:{' '}
          <Text style={{ ...theme.fonts.medium }}>
            {`${date.getDate()} ${monthNames[date.getMonth()]}${
              !time ? '' : `, ${time}`
            }`}
          </Text>
        </Text>
      </View>
    </Card>
  );
});

export default AppointmentCard;
