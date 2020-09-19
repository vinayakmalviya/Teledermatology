import React, { useMemo } from 'react';
import { View } from 'react-native';
import { Divider, List } from 'react-native-paper';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import { profileStyles } from './styles';

import { ScreenWrapper, Subheading, ProfileCard } from '../components';
import translate from '../locales/translate';

const DoctorProfile = ({ navigation }) => {
  const header = useMemo(
    () => ({
      title: translate('doctorProfile.title'),
      backAction: navigation.goBack,
    }),
    [navigation],
  );

  const styles = useMemo(profileStyles(), []);

  return (
    <ScreenWrapper
      {...{ header }}
      style={{
        paddingHorizontal: 16,
        paddingBottom: 80,
      }}>
      <Subheading>{translate('doctorProfile.subtitle1')}</Subheading>
      <View style={{ paddingVertical: 6 }}>
        <ProfileCard />
      </View>
      <Subheading style={styles.subheading}>Options</Subheading>
      <List.Item
        title={translate('doctorProfile.optionChangeLanguage')}
        right={() => (
          <MaterialIcons name="language" size={24} color="#696969" />
        )}
      />
      <Divider />
      <List.Item
        style={styles.listspace}
        title={translate('doctorProfile.optionContactUs')}
        right={() => <MaterialIcons name="call" size={24} color="#696969" />}
      />
      <Divider />
      <List.Item
        style={styles.listspace}
        title={translate('doctorProfile.optionShare')}
        right={() => <MaterialIcons name="share" size={24} color="#696969" />}
      />
      <Divider />
      <List.Item
        style={styles.listspace}
        title={translate('doctorProfile.optionLogOut')}
        right={() => (
          <MaterialIcons name="exit-to-app" size={24} color="#FF7364" />
        )}
      />
      <Divider />
    </ScreenWrapper>
  );
};

export default DoctorProfile;
