import React, { useState, useCallback } from 'react';
import { View } from 'react-native';
import { useField } from 'formik';
import { Text, TextInput, TouchableRipple, useTheme } from 'react-native-paper';
import moment from 'moment';
import Modal from '../Modal';
import DateRangePicker from '../DateRangePicker';

import Label from '../Typography/Label';

export default function ({
  children,
  name,
  label = '',
  disabled = false,
  style = {},
  ...props
}) {
  const [{ value }, { touched, error }, { setValue, setTouched }] = useField(
    name,
  );
  const [showPicker, setShowPicker] = useState(false);
  const theme = useTheme();

  const handleOpen = useCallback(() => setShowPicker(true), []);

  const handleCancel = useCallback(() => setShowPicker(false), []);

  const handleConfirm = useCallback(
    (a, b) => {
      setTouched(true);
      setValue(`${a} | ${b}`);
      handleCancel();
    },
    [handleCancel, setTouched, setValue],
  );

  const renderInputText = useCallback(
    () => (
      <TouchableRipple
        disabled={disabled}
        style={{
          flexGrow: 1,
          justifyContent: 'center',
          paddingHorizontal: 12,
        }}
        onPress={handleOpen}>
        <Text style={{ fontSize: 16 }}>
          {`${moment(value.split('|')[0].trim()).format(
            'DD/MM/YYYY',
          )} | ${moment(value.split('|')[1].trim()).format('DD/MM/YYYY')}`}
        </Text>
      </TouchableRipple>
    ),
    [value, handleOpen, disabled],
  );

  return (
    <>
      <View style={style}>
        {!!label && <Label>{label}</Label>}
        <TextInput
          mode="flat"
          dense={true}
          style={{
            height: 48,
          }}
          error={touched && error}
          render={renderInputText}
        />
      </View>
      <Modal visible={showPicker} onDismiss={handleCancel}>
        <DateRangePicker
          initialRange={[
            moment(value.split('|')[0].trim()).format('YYYY-MM-DD'),
            moment(value.split('|')[1].trim()).format('YYYY-MM-DD'),
          ]}
          onSuccess={handleConfirm}
          theme={{ markColor: theme.colors.primary, markTextColor: 'white' }}
        />
      </Modal>
    </>
  );
}
