import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import CommonModal from '../commonModal';
import { Strings } from '../../common';
import styles from './style';

const DialogModal = (props: any) => {
    const { visible, title, message, onClose, onConfirm, actionType, btnText1, btnText2 } = props;
    return (
        <CommonModal
            visible={visible}
            headerTitle={title}
            cancelBtn={actionType ? false : true}
            onClose={() => onClose()}
        >
            <View style={styles.container}>
            <Text style={styles.titleTxt}>{message}</Text>
            {
                actionType &&
                <View style={styles.btnView}>
                    <TouchableOpacity style={styles.btnStyle} onPress={() => onConfirm()}>
                        <Text style={styles.btnTxt}>{btnText1 ? btnText1 : Strings.Yes}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.btnStyle, { marginLeft: 15 }]} onPress={() => onClose()}>
                        <Text style={styles.btnTxt}>{btnText2 ? btnText2 : Strings.No}</Text>
                    </TouchableOpacity>                    
                </View>
            }
            </View>
        </CommonModal>
    )
}

export default DialogModal;