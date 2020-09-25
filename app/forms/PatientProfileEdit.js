import React, { useCallback } from 'react';
import PropTypes from 'prop-types';
import { View, ViewPropTypes } from 'react-native';
import { FAB, useTheme, Avatar } from 'react-native-paper';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import { withFormik } from 'formik';
import * as yup from 'yup';

import {
  TextInput,
  Picker,
  DateTimePicker,
  ChippedTextInput,
  Subheading,
} from '../components';

import styles from './styles';
import translate from '../locales/translate';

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
  const handleSubmit = useCallback(() => {
    alert(JSON.stringify(values));
  }, [values]);

  const theme = useTheme();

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
                source={{ uri: userData.profilePic }}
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
                onPress={() => alert(isSubmitting)}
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

export default withFormik({
  displayName: 'PatientProfileEditForm',
  validationSchema: validation,
  mapPropsToValues: initialValues,
})(PatientProfileEditForm);
