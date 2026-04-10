import { StyleSheet, Dimensions } from 'react-native';
import { Colors } from '../../common';
const { width } = Dimensions.get('window');
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    subContainer: {
        flex: 1,
        padding: 20,
        paddingTop: 0,
    },
    appLogo: {
        height: 50,
        width: 150,
    },
    title: {
        fontSize: 18,
        textAlign: 'center',
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 10
    },
    btnView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    button: {
        height: 60,
        paddingHorizontal: 5,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        marginHorizontal: 20,
        elevation: 3,
        marginBottom: 10,
    },
    btnText: {
        color: Colors.White,
        fontSize: 14,
        fontWeight: '600',
    },
    selectBtn: {
        backgroundColor: Colors.LightBlue,
        paddingVertical: 12,
        paddingHorizontal: 5,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 20,
        elevation: 3,
        height: 60,
    },
    uploadBtn: {
        backgroundColor: Colors.limeGreen,
    },
    downloadBtn: {
        backgroundColor: Colors.VividBlue,
    },
    imageContainer: {
        backgroundColor: Colors.White,
        borderRadius: 16,
        padding: 6,
        marginBottom: 14,
        alignSelf: 'center',
        elevation: 3,
        marginTop: 10,
    },
    image: {
        width: width * 0.4,
        height: width * 0.4,
        alignSelf: 'center',
        borderRadius: 12,
    },
    imgTitle: {
        color: Colors.Black,
        fontSize: 14,
        fontWeight: '600',
        marginTop: 10,
        textAlign: 'center'
    },
})

export default styles;