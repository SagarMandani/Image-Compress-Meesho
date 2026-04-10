import { StyleSheet, Dimensions } from 'react-native';
import { Colors } from '../../common';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        width: width - 70
    },
    titleTxt: {
        color: Colors.Black,
        fontSize: 14,
        lineHeight: 20,
        textAlign: 'center',
    },
    btnView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 15
    },
    btnTxt: {
        color: Colors.White,
        fontSize: 16,
    },
    btnStyle: {
        minWidth: 70,
        maxWidth: 100,
        backgroundColor: Colors.Green,
        borderRadius: 5,
        paddingHorizontal: 10,
        paddingVertical: 10,
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default styles;