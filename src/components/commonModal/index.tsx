import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Icons } from '../../common';
import styles from './style';
import Modal from 'react-native-modal';

const CommonModal = (props: any) => {
  const {
    visible,
    onClose,
    headerTitle,
    children,
    containerStyle,
    headerTextStyle,
    cancelBtn,
    subContainer,
  } = props;

  return (
    <Modal
      isVisible={visible}
      style={styles.modalView}
      onBackButtonPress={() => onClose()}
      onBackdropPress={() => onClose()}
    >
      <View style={[styles.container, containerStyle]}>
        <View style={styles.subView}>
          <View style={styles.headerView}>
            {cancelBtn && <View style={styles.hLeft} />}
            <Text style={[styles.headerTitle, headerTextStyle]}>
              {headerTitle}
            </Text>
            {cancelBtn && (
              <TouchableOpacity style={styles.hRight} onPress={() => onClose()}>
                <Image source={Icons.cancel} style={styles.closeStyle} />
              </TouchableOpacity>
            )}
          </View>
          <View style={[styles.childView, subContainer]}>{children}</View>
        </View>
      </View>
    </Modal>
  );
};

export default CommonModal;
