import React, { useMemo, useState, useCallback } from 'react';
import { View, Image } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Divider, List } from 'react-native-paper';
import { connect } from 'react-redux';

import { profileStyles } from './styles';

import { ScreenWrapper, Subheading, ProfileCard, Caption } from '../components';
import Button from '../components/Button';
import BottomModal from '../components/BottomModal';

import translate from '../locales/translate';
import { signOutAction } from '../actions/authActions';

const PatientProfile = ({ navigation, logOut }) => {
  const handlePress = useCallback(
    () => navigation.navigate('PatientProfileEdit'),
    [navigation],
  );

  const header = useMemo(
    () => ({
      title: translate('profile.title'),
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
      <Subheading>{translate('profile.subtitle1')}</Subheading>
      <View style={styles.cardspace}>
        <ProfileCard onPress={handlePress} />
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
        onPress={() => setContactUs(true)}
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
        onPress={logOut}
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
                {translate('profile.hospital')}
              </Subheading>
              <Caption style={styles.addressColor}>
                {translate('profile.address')}
              </Caption>
              <Caption style={styles.addressColor}>
                +91 6969420420, +91 4204206969
              </Caption>
              <Button> {translate('profile.call')}</Button>
            </View>
          </BottomModal>
        </>
      ) : (
        <></>
      )}
    </ScreenWrapper>
  );
};

const mapDispatchToProps = (dispatch) => ({
  logOut: () => dispatch(signOutAction()),
});

export default connect(null, mapDispatchToProps)(PatientProfile);
