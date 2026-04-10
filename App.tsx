import React from 'react'
import { StatusBar } from 'react-native';
import { Colors } from './src/common';
import AppNavigator from './src/router';
import FlashMessage from 'react-native-flash-message';

const App = () => {

  return (
    <>
      <StatusBar backgroundColor={Colors.Primary} barStyle={"dark-content"} />
      <AppNavigator />
      <FlashMessage position="top" />
    </>
  )
}

export default App;