import React, { memo } from 'react';
import { View } from 'react-native';
import { Card, Avatar, Text, Divider, useTheme } from 'react-native-paper';

const AppointmentCard = memo(
  ({ doctorData: doctor, status, date, time = null }) => {
    const theme = useTheme();
    return (
      <Card
        style={{
          marginVertical: 4,
        }}
        theme={{ roundness: 8 }}>
        <Card.Title
          left={(props) => (
            <Avatar.Image {...props} source={{ uri: doctor.profilePic }} />
          )}
          title={doctor.name}
          subtitle={`${doctor.hospital}, ${doctor.department}`}
        />
        <Divider />
        <View style={{ padding: 12 }}>
          <Text>
            Date:{' '}
            <Text style={{ ...theme.fonts.medium }}>
              {`${date}${!time ? '' : `, ${time}`}`}
            </Text>
          </Text>
          <Text>
            Status:{' '}
            <Text
              style={{
                ...theme.fonts.medium,
                color: theme.colors.status[status.toUpperCase()],
                textTransform: 'uppercase',
              }}>
              {status}
            </Text>
          </Text>
        </View>
      </Card>
    );
  },
);

export default AppointmentCard;
