import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Platform, Alert} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import Modal from 'react-native-modal';
import styles from './style';
import {Strings} from '../../common';
import {
  check,
  request,
  PERMISSIONS,
  openSettings,
} from 'react-native-permissions';
import DeviceInfo from 'react-native-device-info';

const ImagePickerDialog = props => {
  const {visible, onConfirm, onClose} = props;
  const [apiLevel, setApiLevel] = useState(0);

  useEffect(() => {
    DeviceInfo.getApiLevel().then(level => {
      setApiLevel(level);
    });
  }, []);

  const openCamera = () => {
    ImagePicker.openCamera({
      width: 300,
      height: 300,
      cropping: false,
    })
      .then(image => {
        onConfirm(image);
      })
      .catch(() => onClose());
  };

  const openGallery = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 300,
      cropping: false,
    })
      .then(image => {
        onConfirm(image);
      })
      .catch(() => onClose());
  };

  const requestPermission = async type => {
    const gallery = type === 'gallery' ? true : false;
    const photoPermissions =
      Platform.OS === 'android'
        ? apiLevel < 33
          ? PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE
          : 'granted'
        : PERMISSIONS.IOS.PHOTO_LIBRARY;
    const cameraPermissions =
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.CAMERA
        : PERMISSIONS.IOS.CAMERA;
    const permission = gallery ? photoPermissions : cameraPermissions;
    request(permission).then(statuses => {
      check(permission).then(status => {
        if (status === 'granted') {
          gallery ? openGallery() : openCamera();
        } else {
          request(permission).then(result => {
            if (result === 'granted' || permission === 'granted') {
              gallery ? openGallery() : openCamera();
            } else {
              setTimeout(() => {
                Alert.alert(
                  Strings.permissionAllow,
                  gallery ? Strings.permissionMsg : Strings.permissionCameraMsg,
                  [
                    {text: Strings.No},
                    {
                      text: Strings.Yes,
                      style: 'cancel',
                      onPress: () => openSettings().catch(() => {}),
                    },
                  ],
                );
              }, 200);
            }
          });
        }
      });
    });
  };

  return (
    <Modal
      isVisible={visible}
      style={styles.modalStyle}
      onBackdropPress={() => onClose()}
      onBackButtonPress={() => onClose()}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.buttonText}>{Strings.SelectImage}</Text>
          <TouchableOpacity
            style={styles.option}
            onPress={() => requestPermission('camera')}>
            <Text style={styles.optionText}>📷 {Strings.TakePhoto}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.option}
            onPress={() => requestPermission('gallery')}>
            <Text style={styles.optionText}>🖼️ {Strings.Gallery}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancel} onPress={() => onClose()}>
            <Text style={styles.cancelText}>{Strings.Cancel}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default ImagePickerDialog;
