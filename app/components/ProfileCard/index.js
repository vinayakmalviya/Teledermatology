import React, { memo } from 'react';
import { View } from 'react-native';
import { Card, Avatar, Text, Divider, IconButton } from 'react-native-paper';
import { connect } from 'react-redux';

const ProfileCard = memo(({ userData }) => {
  return (
    <Card
      style={{
        marginVertical: 4,
      }}
      theme={{ roundness: 8 }}>
      <Card.Title
        left={(props) => (
          <Avatar.Image {...props} source={{ uri: userData.profilePic }} />
        )}
        right={() => (
          <IconButton
            icon="pencil"
            color="#696969"
            size={24}
            onPress={() => alert('Edit')}
          />
        )}
        {...{ title: userData.name, subtitle: userData.email }}
      />
      <Divider />
      <View style={{ padding: 12 }}>
        <Text>Your Availability: </Text>
        <Text>Phone Number: </Text>
      </View>
    </Card>
  );
});

const mapStateToProps = (state) => ({
  userData: state.authReducer.userData,
});

export default connect(mapStateToProps)(ProfileCard);
