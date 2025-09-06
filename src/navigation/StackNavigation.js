import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import TabNavigation from '../TabNavigation';
import SplashScreen from '../SplashScreen';
import ProjectsScreen from '../ProjectsScreen';

const Stack = createNativeStackNavigator();

export default function StackNavigation() {
    return (
        <Stack.Navigator initialRouteName='SplashScreen'
            screenOptions={{
                headerShown:false,
            }}
        >
            <Stack.Screen name="SplashScreen" component={SplashScreen} />
            <Stack.Screen name="TabNav" component={TabNavigation} />
            <Stack.Screen name="ProjectScreen" component={ProjectsScreen} />
        </Stack.Navigator>
    )
}