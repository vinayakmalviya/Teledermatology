import React from 'react';
import { Headline } from 'react-native-paper';

export default function ({ children, style }) {
  return (
    <Headline
      style={{
        fontSize: 28,
        lineHeight: 48,
        fontWeight: '700',
        color: '#696969',
        ...style,
      }}>
      {children}
    </Headline>
  );
}
