import React from 'react';
import {
  configureFonts,
  DefaultTheme,
  Provider as PaperProvider,
} from 'react-native-paper';
import { Provider as ReduxProvider } from 'react-redux';

// import Navigator from './config/routes';
import Screens from './screens';
import store from './config/store';

/* Fonts for react-native-paper */
const fontConfig = {
  default: {
    regular: {
      fontFamily: 'NotoSans-Regular',
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: 'NotoSans-Bold',
      fontWeight: 'normal',
    },
    light: {
      fontFamily: 'NotoSans-Regular',
      fontWeight: '400',
    },
    thin: {
      fontFamily: 'NotoSans-Regular',
      fontWeight: '300',
    },
  },
};

/* react-native-paper theme */
const theme = {
  ...DefaultTheme,
  fonts: configureFonts(fontConfig),
  colors: {
    ...DefaultTheme.colors,
    primary: '#6C63FF',
    accent: '#FF7364',
  },
};

const App = () => {
  return (
    <ReduxProvider store={store}>
      <PaperProvider theme={theme}>
        <Screens />
      </PaperProvider>
    </ReduxProvider>
  );
};

export default App;
