import React, { useCallback, useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { View, ViewPropTypes } from 'react-native';
import { FAB, useTheme, Avatar } from 'react-native-paper';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import ImagePicker from 'react-native-image-crop-picker';

import { withFormik } from 'formik';
import * as yup from 'yup';

import {
  TextInput,
  Picker,
  DateTimePicker,
  ChippedTextInput,
  Subheading,
} from '../components';
import Caption from '../components/Typography/Caption';
import BottomModal from '../components/BottomModal';

import styles from './styles';
import translate from '../locales/translate';
import useFormSubmit from '../hooks/useFormSubmit';

const today = new Date();
const initialDate = new Date(1900, 0, 2);

const PatientProfileEditForm = ({
  // Form props
  values,
  dirty,
  isValid,
  isSubmitting,
  setSubmitting,
  // Screen props
  style,
  onSubmit,
  onSubmitSuccess,
  onSubmitFail,
  userData,
}) => {
  const theme = useTheme();
  const [profilePic, setProfilePic] = useState(userData.profilePic);
  const [photoUpdated, setPhotoUpdated] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [photo, setPhoto] = useState({});

  const handleSubmit = useFormSubmit({
    values: { photoUpdated, photo, updateData: values },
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
      // multiple: true,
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
      // multiple: true,
      compressImageQuality: 0.75,
      mediaType: 'photo',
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
          <Subheading style={{ paddingBottom: 16 }}>
            {translate('profileEdit.patientFormTitle')}
          </Subheading>
          <View style={styles.inputRow}>
            <View>
              <Avatar.Image
                source={{ uri: profilePic }}
                size={96}
                style={{ marginRight: 10 }}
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
                  <MaterialIcons size={16} color="white" name="edit" />
                )}
                theme={{ colors: { accent: theme.colors.primary } }}
                // onPress={() =>
                //   ImagePicker.openCamera({
                //     width: 300,
                //     height: 400,
                //     cropping: true,
                //   }).then((image) => {
                //     setProfilePic(image.path);
                //     setPhotoUpdated(true);
                //   })
                // }
                onPress={() => {
                  setShowPicker(true);
                }}
              />
            </View>
            <TextInput
              style={styles.inputRowRight}
              name="name"
              label={translate('register.fullNameLabel')}
              placeholder={translate('register.fullNamePlaceholder')}
              disabled={isSubmitting}
              maxLength={100}
              textContentType="name"
              autoCompleteType="name"
              autoCapitalize="words"
              returnKeyType="next"
            />
          </View>
          <View style={styles.inputRow}>
            <DateTimePicker
              style={styles.inputRowLeft}
              name="dob"
              label={translate('register.dobLabel')}
              disabled={isSubmitting}
              maximumDate={today}
              minimumDate={initialDate}
            />
            <Picker
              style={styles.inputRowRight}
              name="gender"
              label={translate('register.genderLabel')}
              disabled={isSubmitting}
              items={[
                { value: 'male', label: 'Male' },
                { value: 'female', label: 'Female' },
              ]}
            />
          </View>
          <TextInput
            name="email"
            label={translate('profileEdit.patientFormEmailLabel')}
            placeholder={translate('register.emailPlaceholder')}
            disabled={isSubmitting}
            textContentType="emailAddress"
            keyboardType="email-address"
            autoCompleteType="email"
            returnKeyType="next"
          />
          <ChippedTextInput
            name="diseases"
            label={translate('register.diseasesLabel')}
            placeholder={translate('register.diseasesPlaceholder')}
            disabled={isSubmitting}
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

PatientProfileEditForm.propTypes = {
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
  dob: yup.date().min(initialDate).max(today).required(),
  gender: yup.mixed().oneOf(['male', 'female']).required(),
  email: yup.string().email().required(),
  diseases: yup.array().of(yup.string()),
});

const initialValues = (props) => ({
  name: props.userData.name,
  dob: new Date(props.userData.dob),
  gender: props.userData.gender,
  email: props.userData.email,
  diseases: props.userData.diseases,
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

export default withFormik({
  displayName: 'PatientProfileEditForm',
  validationSchema: validation,
  mapPropsToValues: initialValues,
})(PatientProfileEditForm);
