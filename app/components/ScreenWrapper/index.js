import React from 'react';
import { View, StatusBar, SafeAreaView, ScrollView } from 'react-native';
import { useTheme } from 'react-native-paper';

const ScreenWrapper = ({
  children,
  scrolling = true,
  statusBarColor,
  renderFooter,
  style = {},
}) => {
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flexGrow: 1 }}>
      <StatusBar
        backgroundColor={statusBarColor || theme.colors.background}
        animated={true}
        barStyle="dark-content"
      />
      {scrolling ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            flexGrow: 1,
            backgroundColor: theme.colors.background,
            ...style,
          }}>
          {children}
        </ScrollView>
      ) : (
        <View
          style={{
            backgroundColor: theme.colors.background,
            flexGrow: 1,
            ...style,
          }}>
          {children}
        </View>
      )}
      {renderFooter && renderFooter()}
    </SafeAreaView>
  );
};

export default ScreenWrapper;
