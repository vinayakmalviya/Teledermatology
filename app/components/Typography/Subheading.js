import React from 'react';
import { Subheading } from 'react-native-paper';

export default function ({ children, style }) {
  return (
    <Subheading
      style={{
        fontSize: 18,
        lineHeight: 24,
        fontWeight: '700',
        color: '#4B45B2',
        ...style,
      }}>
      {children}
    </Subheading>
  );
}
