import {StyleSheet} from 'react-native';
import { Colors } from '../../common';

const styles = StyleSheet.create({
  modalStyle: {
    margin: 0,
  },
  container: {
    flex: 1,
     justifyContent: 'center',
      alignItems: 'center'
    },
  buttonText: {
    color: Colors.Black, 
    fontWeight: 'bold', 
    textAlign: 'center'
  },
  preview: {
    marginTop: 20,
    width: 200,
    height: 200,
    borderRadius: 10,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: Colors.BlackRGB(0.4),
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  option: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.LightGrey,
  },
  optionText: {
    fontSize: 16,
  },
  cancel: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  cancelText: {
    color: 'red',
    fontWeight: 'bold',
  },
});

export default styles;
