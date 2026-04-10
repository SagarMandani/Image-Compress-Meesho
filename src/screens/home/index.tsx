import React, { useState } from 'react';
import { View, Text, Platform, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Config, Strings, Utils } from '../../common';
import { DialogModal, ImagePickerDialog, Spinner } from '../../components';
import styles from './style';
import axios from 'axios';
import RNFS from 'react-native-fs';

const Home = () => {
    const [imageVisible, setImageVisible] = useState<boolean>(false);
    const [loader, setLoader] = useState<boolean>(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [responseImage, setResponseImage] = useState('');
    const [dialogVisible, setDialogVisible] = useState<boolean>(false);

    const onConfirmUploadImg = async () => {
        if (selectedImage?.path) {
            setDialogVisible(true);
        } else {
            Utils.showToast('Error', Strings.SelectImg, 'error');
        }
    };

    const onSelectImage = (obj: any) => {
        setImageVisible(false);
        if (!obj) {
            Utils.showToast('Error', Strings.NoImage, 'error');
            return;
        }
        if (obj?.path) {
            setResponseImage('');
            setSelectedImage(obj);
        }
    };

    const onUploadImg = async () => {
        setDialogVisible(false);
        if (selectedImage?.path) {
            const formData = new FormData();
            const fileName = selectedImage?.path?.split('/').pop();
            formData.append('image', {
                name: fileName,
                type: selectedImage.mime,
                uri:
                    Platform.OS === 'ios'
                        ? selectedImage.path.replace('file://', '')
                        : selectedImage.path,
            });
            try {
                setLoader(true);
                const response = await axios.post(
                    `${Config.defaultUrl}/${Config.upload}`,
                    formData,
                    {
                        headers: {
                            'Content-Type': 'multipart/form-data',
                        },
                    }
                );
                setLoader(false);
                const { status, data } = response;
                if (status) {
                    setResponseImage(`${Config.defaultUrl}${data.imagePath}`);
                    Utils.showToast('Success', Strings.ImgSuccess, 'success');
                } else {
                    Utils.showToast('Error', Strings.ImgNoSuccess, 'error');
                }
            } catch (error) {
                setLoader(false);
                Utils.showToast('Error', Strings.UploadFailed, 'error');
            }
        } else {
            Utils.showToast('Error', Strings.SelectImg, 'error');
        }
    }

    const onDownloadImage = async () => {
        if (!responseImage) {
            Utils.showToast('Error', Strings.NoDownload, 'error');
            return;
        }
        const fileName = responseImage.split('/').pop();
        const filePath = `${RNFS.DownloadDirectoryPath}/${fileName}`;
        try {
            const downloadResult = await RNFS.downloadFile({
                fromUrl: responseImage,
                toFile: filePath,
            }).promise;
            if (downloadResult.statusCode === 200) {
                Utils.showToast(Strings.Downloaded, filePath, 'success');
            } else {
                Utils.showToast('Error', Strings.DownloadFailed, 'error');
            }
        } catch (err) {
            console.log(err);
            Utils.showToast('Error', Strings.DownloadFailed, 'error');
        }
    };

    return (
        <View style={styles.container}>
            <SafeAreaView edges={['top', 'left', 'right']} />
            <Text style={styles.title}>{Strings.Welcome}</Text>
            <View style={styles.subContainer}>
                <Text>{Strings.AppName}</Text>
                {selectedImage?.path && (
                    <>
                        <Text style={styles.imgTitle}>{Strings.SourceImg}</Text>
                        <View style={styles.imageContainer}>]
                            <Image
                                source={{ uri: selectedImage?.path }}
                                style={styles.image}
                            />
                        </View>
                    </>
                )}
                {/* Show API Response Image */}
                {responseImage && (
                    <>
                        <Text style={styles.imgTitle}>{Strings.FinalImg}</Text>
                        <View style={styles.imageContainer}>
                            <Image
                                source={{ uri: responseImage }}
                                style={styles.image}
                            />
                        </View>
                    </>
                )}
            </View>
            <TouchableOpacity
                style={styles.selectBtn}
                onPress={() => setImageVisible(true)}
            >
                <Text style={styles.btnText}>{Strings.SelectImage}</Text>
            </TouchableOpacity>

            <View style={styles.btnView}>
                <TouchableOpacity
                    style={[styles.button, styles.uploadBtn]}
                    disabled={selectedImage?.path ? false : true}
                    onPress={() => onConfirmUploadImg()}
                >
                    <Text style={styles.btnText}>{Strings.UploadImage}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.downloadBtn]}
                    disabled={responseImage ? false : true}
                    onPress={() => onDownloadImage()}
                >
                    <Text style={styles.btnText}>{Strings.DownloadImage}</Text>
                </TouchableOpacity>
            </View>
            {dialogVisible && (
                <DialogModal
                    visible={dialogVisible}
                    title={Strings.AppName}
                    message={Strings.uploadImgMsg}
                    actionType='Confirmation'
                    btnText2={Strings.No}
                    onClose={() => setDialogVisible(false)}
                    onConfirm={() => onUploadImg()}
                />
            )}
            {imageVisible && (
                <ImagePickerDialog
                    visible={imageVisible}
                    onConfirm={(image: any) => onSelectImage(image)}
                    onClose={() => setImageVisible(false)}
                />
            )}
            {loader && <Spinner />}
            <SafeAreaView edges={['bottom']} />
        </View>
    )
}
export default Home;