import React, { useCallback } from 'react';
import PropTypes from 'prop-types';
import { View, ViewPropTypes } from 'react-native';
import { Avatar, FAB } from 'react-native-paper';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { connect } from 'react-redux';
import moment from 'moment';

import { withFormik } from 'formik';
import * as yup from 'yup';

import {
  TextInput,
  Subheading,
  DateTimePicker,
  DateRangePicker,
  Label,
} from '../components';

import styles from './styles';
import translate from '../locales/translate';
// import useFormSubmit from '../hooks/useFormSubmit';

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
  /* const handleSubmit = useFormSubmit({
    values,
    setSubmitting,
    onSubmit,
    onSubmitSuccess,
    onSubmitFail,
  }); */

  const handleSubmit = useCallback(() => {
    alert(JSON.stringify(values));
  }, [values]);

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
                source={{ uri: userData.profilePic }}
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
                onPress={() => alert(isSubmitting)}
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
        style={styles.submit}
        icon="check"
        onPress={handleSubmit}
        loading={isSubmitting}
      />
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
  selectDate: yup.date().min(initialDate).max(today).required(),
  email: yup.string().email(),
  availability: yup.string(),
});

const initialValues = ({ userData }) => ({
  name: userData.name,
  startTime: moment(userData.availability.startTime, 'HH:mm').toDate(),
  endTime: moment(userData.availability.endTime, 'HH:mm').toDate(),
  hospital: userData.hospital,
  type: userData.department,
  email: userData.email,
  availability: `${userData.availability.startDate} | ${userData.availability.endDate}`,
});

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
