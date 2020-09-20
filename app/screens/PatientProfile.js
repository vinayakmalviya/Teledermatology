import React, { useMemo } from 'react';
import { View } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Divider, List } from 'react-native-paper';
import { profileStyles } from './styles';
import { ScreenWrapper, Subheading } from '../components';
import ProfileCard from '../components/ProfileCard';
import translate from '../locales/translate';

const PatientProfile = ({ navigation }) => {
  const header = useMemo(
    () => ({
      title: translate('profile.title'),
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
      <Subheading>{translate('profile.subtitle1')}</Subheading>
      <View style={styles.cardspace}>
        <ProfileCard />
      </View>
      <Subheading style={styles.subheading}>
        {translate('profile.subtitle2')}
      </Subheading>
      <List.Item
        style={styles.listspace}
        title={translate('profile.optionChangeLanguage')}
        right={() => (
          <MaterialIcons name="language" size={24} color="#696969" />
        )}
      />
      <Divider />
      <List.Item
        style={styles.listspace}
        title={translate('profile.optionContactUs')}
        right={() => <MaterialIcons name="call" size={24} color="#696969" />}
      />
      <Divider />
      <List.Item
        style={styles.listspace}
        title={translate('profile.optionShare')}
        right={() => <MaterialIcons name="share" size={24} color="#696969" />}
      />
      <Divider />
      <List.Item
        style={styles.listspace}
        title={translate('profile.optionLogOut')}
        right={() => (
          <MaterialIcons name="exit-to-app" size={24} color="#FF7364" />
        )}
      />
      <Divider />
    </ScreenWrapper>
  );
};

export default PatientProfile;
