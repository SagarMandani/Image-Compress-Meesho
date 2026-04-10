import {StyleSheet} from 'react-native';
import {Colors} from '../../common';

const styles = StyleSheet.create({
  modalView: {
    margin: 0,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subView: {
    borderRadius: 15,
    backgroundColor: Colors.White,
    margin: 10,
  },
  headerView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 15,
    paddingBottom: 15,
    borderBottomColor: Colors.BlackRGB(0.5),
    borderBottomWidth: 1,
  },
  headerTitle: {
    textAlign: 'center',
    flex: 1,
    fontSize: 16,
    color: Colors.Black
  },
  closeStyle: {
    height: 22,
    width: 22,
    tintColor: Colors.Green,
  },
  hRight: {
    paddingLeft: 10,
    paddingRight: 15,
  },
  hLeft: {
    width: 30,
  },
  childView: {
    margin: 15,
  },
});

export default styles;
