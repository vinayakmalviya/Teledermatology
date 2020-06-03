import { StyleSheet } from 'react-native';

const loadingStyles = () => () =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

const authBaseStyles = {
  container: {
    justifyContent: 'space-between',
    flexGrow: 1,
    padding: 16,
    paddingTop: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputRowLeft: {
    flex: 1,
    marginRight: 4,
  },
  inputRowRight: {
    flex: 1,
    marginLeft: 4,
  },
  inputGroup: {
    marginBottom: 16,
  },
};

const loginStyles = ({ width }) => () =>
  StyleSheet.create({
    ...authBaseStyles,
    illustrationContainer: {
      paddingVertical: 12,
    },
    illustration: {
      width: width - 32,
    },
  });

const registerStyles = () => () =>
  StyleSheet.create({
    ...authBaseStyles,
  });

export { loadingStyles, loginStyles, registerStyles };
