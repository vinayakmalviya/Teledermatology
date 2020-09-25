import React from 'react';
import PropTypes from 'prop-types';
import { View, ViewPropTypes } from 'react-native';
import { Avatar, FAB } from 'react-native-paper';
import { connect } from 'react-redux';

import { withFormik } from 'formik';
import * as yup from 'yup';

import { TextInput, Button, DateTimePicker, Subheading } from '../components';

import DateRangePicker from '../components/DateRangePicker';

import styles from './styles';
import translate from '../locales/translate';
import useFormSubmit from '../hooks/useFormSubmit';

const today = new Date();
const initialDate = new Date(1900, 0, 2);

const DoctorProfileEditForm = ({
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
  const handleSubmit = useFormSubmit({
    values,
    setSubmitting,
    onSubmit,
    onSubmitSuccess,
    onSubmitFail,
  });

  return (
    <>
      <View style={style}>
        <View style={styles.inputGroup}>
          <Subheading>{translate('profileEdit.formTitle1')}</Subheading>
          <TextInput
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
          {/* <View style={styles.inputRow}>
          <DateRangePicker />
        </View> */}
          <Subheading>{translate('profileEdit.formTitle2')}</Subheading>
          <View style={styles.inputRow}>
            <Avatar.Image size={96} source={{ uri: userData.profilePic }} />
            <FAB
              style={styles.fab}
              small
              icon="pencil"
              color="#FFFFFF"
              onPress={() => alert('Edit')}
            />
            <TextInput
              name="name"
              label={translate('profileEdit.nameLabel')}
              placeholder={userData.name}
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
            placeholder={userData.hospital}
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
            placeholder={userData.department}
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
            placeholder={userData.email}
            disabled={isSubmitting}
            textContentType="emailAddress"
            keyboardType="email-address"
            autoCompleteType="email"
            returnKeyType="next"
          />
        </View>
      </View>
      <View style={{ margin: 16 }}>
        <FAB
          style={styles.submit}
          icon="check"
          onPress={handleSubmit}
          loading={isSubmitting}
        />
      </View>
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
  hospital: yup
    .string()
    .required()
    .matches(/^([a-zA-Z]{3,30}\s*)+$/g),
  type: yup
    .string()
    .required()
    .matches(/^([a-zA-Z]{3,30}\s*)+$/g),
  selectDate: yup.date().min(initialDate).max(today).required(),
  email: yup.string().email(),
});

const initialValues = () => ({
  name: '',
  selectDate: new Date(),
  hospital: '',
  type: '',
  email: '',
});

const mapStateToProps = (state) => ({
  userData: state.authReducer.userData,
});

const DoctorEditForm = withFormik({
  displayName: 'DoctorProfileEditForm',
  validationSchema: validation,
  mapPropsToValues: initialValues,
})(DoctorProfileEditForm);

const Final = connect(mapStateToProps)(DoctorEditForm);

export default Final;
