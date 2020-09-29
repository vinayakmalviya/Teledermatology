import React, { useState, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { View, ViewPropTypes } from 'react-native';
import { Avatar, FAB, useTheme } from 'react-native-paper';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { connect } from 'react-redux';
import moment from 'moment';
import ImagePicker from 'react-native-image-crop-picker';

import { withFormik } from 'formik';
import * as yup from 'yup';

import {
  TextInput,
  Subheading,
  DateTimePicker,
  DateRangePicker,
  Label,
  BottomModal,
  Caption,
} from '../components';

import styles from './styles';
import translate from '../locales/translate';
import useFormSubmit from '../hooks/useFormSubmit';

const today = new Date();

const DoctorProfileEditForm = ({
  // Form props
  values,
  dirty,
  isValid,
  errors,
  isSubmitting,
  setSubmitting,
  // Screen props
  style,
  onSubmit,
  onSubmitSuccess,
  onSubmitFail,
  userData,
}) => {
  const [profilePic, setProfilePic] = useState(userData.profilePic);
  const [photoUpdated, setPhotoUpdated] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [photo, setPhoto] = useState({});
  const theme = useTheme();

  const handleSubmit = useFormSubmit({
    values: {
      photoUpdated,
      photo,
      updateData: {
        ...values,
        availability: {
          startDate: values.availability.split('|')[0].trim(),
          endDate: values.availability.split('|')[1].trim(),
          startTime: values.startTime,
          endTime: values.endTime,
        },
      },
    },
    setSubmitting,
    onSubmit,
    onSubmitSuccess,
    onSubmitFail,
  });

  const handlePicked = useCallback(
    (media) => {
      setShowPicker(false);
      setProfilePic(media.path);
      setPhoto({ uri: media.path, type: media.mime });
      setPhotoUpdated(true);
    },
    [setShowPicker, setProfilePic, setPhotoUpdated],
  );

  const captureImage = useCallback(() => {
    ImagePicker.openCamera({
      compressImageQuality: 0.75,
      mediaType: 'photo',
      cropping: true,
    })
      .then((image) => {
        handlePicked(image);
      })
      .catch(() => {});
  }, [handlePicked]);

  const selectFromGallery = useCallback(() => {
    ImagePicker.openPicker({
      compressImageQuality: 0.75,
      mediaType: 'photo',
      cropping: true,
    })
      .then((image) => {
        handlePicked(image);
      })
      .catch(() => {});
  }, [handlePicked]);

  const buttons = useMemo(
    () => [
      {
        icon: 'camera',
        label: 'Photo',
        onPress: captureImage,
        bgColor: '#D1E1FE',
        color: '#5294FD',
      },
      {
        icon: 'image',
        label: 'Gallery',
        onPress: selectFromGallery,
        bgColor: '#DECCFF',
        color: '#7E49FE',
      },
    ],
    [captureImage, selectFromGallery],
  );

  return (
    <>
      <View style={style}>
        <View style={styles.inputGroup}>
          <Subheading>{translate('profileEdit.formTitle1')}</Subheading>
          <Label>{translate('profileEdit.dateLabel')}</Label>
          <DateRangePicker name="availability" minDate={today} />
          <Label>{translate('profileEdit.timeLabel')}</Label>
          <View style={styles.inputRow}>
            <DateTimePicker
              mode="time"
              style={styles.inputRowLeft}
              name="startTime"
              minuteInterval={15}
              disabled={isSubmitting}
            />
            <Label style={{ fontSize: 14 }}>
              {translate('profileEdit.to')}
            </Label>
            <DateTimePicker
              mode="time"
              style={styles.inputRowRight}
              name="endTime"
              minuteInterval={15}
              disabled={isSubmitting}
            />
          </View>
          <Subheading style={{ marginVertical: 10 }}>
            {translate('profileEdit.formTitle2')}
          </Subheading>
          <View style={styles.inputRow}>
            <View>
              <Avatar.Image
                size={96}
                style={{ marginRight: 10 }}
                source={{ uri: profilePic }}
              />
              <FAB
                style={{
                  position: 'absolute',
                  marginRight: 10,
                  right: 0,
                  bottom: 0,
                  height: 30,
                  width: 30,
                }}
                small
                icon={({ size, color }) => (
                  <MaterialIcons
                    size={16}
                    style={{ marginTop: -1 }}
                    color={color}
                    name="edit"
                  />
                )}
                theme={{ colors: { accent: '#6C63FF' } }}
                onPress={() => {
                  setShowPicker(true);
                }}
              />
            </View>
            <TextInput
              name="name"
              label={translate('profileEdit.nameLabel')}
              disabled={isSubmitting}
              maxLength={100}
              textContentType="name"
              autoCompleteType="name"
              autoCapitalize="words"
              returnKeyType="next"
              style={{ paddingTop: 20, paddingLeft: 20, flex: 1 }}
            />
          </View>
          <TextInput
            name="hospital"
            label={translate('profileEdit.hospitalLabel')}
            disabled={isSubmitting}
            maxLength={100}
            textContentType="name"
            autoCompleteType="name"
            autoCapitalize="words"
            returnKeyType="next"
          />
          <TextInput
            name="type"
            label={translate('profileEdit.typeLabel')}
            disabled={isSubmitting}
            maxLength={100}
            textContentType="name"
            autoCompleteType="name"
            autoCapitalize="words"
            returnKeyType="next"
          />
          <TextInput
            name="email"
            label={translate('profileEdit.emailLabel')}
            disabled={isSubmitting}
            textContentType="emailAddress"
            keyboardType="email-address"
            autoCompleteType="email"
            returnKeyType="next"
          />
        </View>
      </View>
      <FAB
        style={{ position: 'absolute', margin: 16, right: 0, bottom: 0 }}
        icon="check"
        theme={{ colors: { accent: theme.colors.primary } }}
        onPress={handleSubmit}
        loading={isSubmitting}
        disabled={!isValid}
      />
      <BottomModal
        visible={showPicker}
        onDismiss={() => {
          setShowPicker(false);
        }}>
        <View style={pickerStyles.buttonsGroup}>
          {buttons.map(({ icon, label, bgColor, color, onPress }) => (
            <View key={icon} style={pickerStyles.buttonContainer}>
              <FAB
                icon={icon}
                style={pickerStyles.button}
                onPress={onPress}
                theme={{ colors: { accent: bgColor } }}
                color={color}
              />
              <Caption small style={{ ...styles.bottonLabel, color }}>
                {label.toUpperCase()}
              </Caption>
            </View>
          ))}
        </View>
      </BottomModal>
    </>
  );
};

DoctorProfileEditForm.propTypes = {
  values: PropTypes.shape({}).isRequired,
  dirty: PropTypes.bool.isRequired,
  isValid: PropTypes.bool.isRequired,
  isSubmitting: PropTypes.bool.isRequired,
  setSubmitting: PropTypes.func.isRequired,
  style: ViewPropTypes.style,
  onSubmit: PropTypes.func.isRequired,
  onSubmitSuccess: PropTypes.func,
  onSubmitFail: PropTypes.func,
};

const validation = yup.object().shape({
  name: yup
    .string()
    .required()
    .matches(/^([a-zA-Z]{3,30}\s*)+$/g),
  startTime: yup.date().required(),
  endTime: yup.date().required(),
  hospital: yup.string().required(),
  type: yup.string().required(),
  email: yup.string().email().required(),
  availability: yup.string().required(),
});

const initialValues = ({ userData }) => ({
  name: userData.name,
  startTime: moment(userData.availability.startTime, 'hh:mm A').toDate(),
  endTime: moment(userData.availability.endTime, 'hh:mm A').toDate(),
  hospital: userData.hospital,
  type: userData.department,
  email: userData.email,
  availability: `${userData.availability.startDate} | ${userData.availability.endDate}`,
});

const pickerStyles = {
  buttonsGroup: {
    margin: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    margin: 8,
    alignItems: 'center',
    flexGrow: 1,
  },
  button: {
    elevation: 0,
  },
  bottonLabel: {
    margin: 0,
  },
};

const mapStateToProps = (state) => ({
  userData: state.authReducer.userData,
});

export default connect(mapStateToProps)(
  withFormik({
    displayName: 'DoctorProfileEditForm',
    validationSchema: validation,
    mapPropsToValues: initialValues,
  })(DoctorProfileEditForm),
);
