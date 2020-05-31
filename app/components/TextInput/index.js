import React from 'react';
import { useField } from 'formik';
import { TextInput } from 'react-native-paper';

export default function ({ children, name, ...props }) {
  const [{ value, onChange, onBlur }, { touched, error }] = useField(name);
  return (
    <TextInput
      mode="flat"
      dense={true}
      style={{
        height: 48,
      }}
      error={touched && error}
      onChangeText={onChange(name)}
      onBlur={onBlur(name)}
      value={value}
      {...props}
    />
  );
}
