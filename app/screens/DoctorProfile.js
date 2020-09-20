import React, { useMemo, useState } from 'react';
import { View, Image } from 'react-native';
import { Divider, List } from 'react-native-paper';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import { profileStyles } from './styles';

import { ScreenWrapper, Subheading, ProfileCard, Caption } from '../components';
import translate from '../locales/translate';
import BottomModal from '../components/BottomModal';
import Button from '../components/Button';

const DoctorProfile = ({ navigation }) => {
  const header = useMemo(
    () => ({
      title: translate('doctorProfile.title'),
      backAction: navigation.goBack,
    }),
    [navigation],
  );

  const styles = useMemo(profileStyles(), []);
  const [contactUs, setContactUs] = useState(false);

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
        onPress={() => setContactUs(true)}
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
      {contactUs ? (
        <>
          <BottomModal
            visible={contactUs}
            onDismiss={() => {
              setContactUs(false);
            }}>
            <View style={styles.modalContainer}>
              <View style={styles.image}>
                <Image
                  source={require('../../assets/images/trust_logo.png')}
                  style={styles.trustSize}
                />
                <Image
                  source={require('../../assets/images/hospital_logo.jpeg')}
                  style={styles.hospitalSize}
                />
              </View>
              <Subheading style={styles.hospitalNameSize}>
                {translate('doctorProfile.hospital')}
              </Subheading>
              <Caption style={styles.addressColor}>
                {translate('doctorProfile.address')}
              </Caption>
              <Caption style={styles.addressColor}>
                +91 6969420420, +91 4204206969
              </Caption>
              <Button> {translate('doctorProfile.call')}</Button>
            </View>
          </BottomModal>
        </>
      ) : (
        <></>
      )}
    </ScreenWrapper>
  );
};

export default DoctorProfile;
