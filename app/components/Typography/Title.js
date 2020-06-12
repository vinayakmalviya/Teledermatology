import React from 'react';
import { Title } from 'react-native-paper';

export default function ({ children, style }) {
  return (
    <Title
      style={{
        fontSize: 26,
        lineHeight: 32,
        marginVertical: 8,
        color: '#3F3D56',
        ...style,
      }}>
      {children}
    </Title>
  );
}
