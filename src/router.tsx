import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Splash, Home } from './screens';
import { Constants } from './common';

const Stack = createNativeStackNavigator();

const HomeStack = () => {
    return (
        <Stack.Navigator initialRouteName={Constants.Screen.Home} screenOptions={{ headerShown: false }}>
            <Stack.Screen name={Constants.Screen.Home} component={Home} />
        </Stack.Navigator>
    );
}

const AppStackNavigator = () => {
    const [loader, setLoader] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoader(false);
        }, 3000);
    }, [])

    if(loader) {
       return <Splash />
    }

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name={Constants.Screen.HomeStack} component={HomeStack} />
        </Stack.Navigator>
    );
}

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <AppStackNavigator />
        </NavigationContainer>
    );
};

export default AppNavigator;