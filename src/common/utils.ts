import { showMessage } from 'react-native-flash-message';
import Colors from './colors';
// common method file

export const Capitalize = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export const showToast = (title = 'Error', message: string, type = 'error') => {
    showMessage({
        message: title,
        description: message,
        type,
        backgroundColor: type === 'error' ? Colors.Red1 : Colors.Green1,
        icon: {
            icon: type === 'error' ? 'danger' : type,
            position: 'left',
            style: { marginTop: 2 },
        },
    });
};