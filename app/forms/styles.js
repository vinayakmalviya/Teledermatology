import { StyleSheet } from 'react-native';

export default StyleSheet.create({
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
  fab: {
    position: 'absolute',
    margin: 60,
    left: 0,
    bottom: -70,
    backgroundColor: '#4B45B2',
  },
  submit: {
    position: 'absolute',
    // margin: 16,
    right: 0,
    // bottom: -70,
    bottom: 0,
    backgroundColor: '#4B45B2',
  },
});
