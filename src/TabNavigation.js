import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Ionicons from 'react-native-vector-icons/Ionicons'
import HomePage from './HomePage'
import AboutMeScreen from './AboutMeScreen'
import SkillScreen from './SkillScreen'
import ServiceScreen from './ServiceScreen'
import ContactScreen from './ContactScreen'
const Tab = createBottomTabNavigator()
export default function TabNavigation() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false, // hide top header
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName
                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline'
                    } else if (route.name === 'AboutMe') {
                        iconName = focused ? 'person' : 'person-outline'
                    } else if (route.name === 'SkillScreen') {
                        iconName = focused ? 'code-slash' : 'code-slash-outline'
                    } else if (route.name === 'ServiceScreen') {
                        iconName = focused ? 'briefcase' : 'briefcase-outline'
                    } else if (route.name === 'ContactMe') {
                        iconName = focused ? 'call' : 'call-outline'
                    }
                    return <Ionicons name={iconName} size={size} color={color} />
                },
                tabBarActiveTintColor: '#FFFFFF',   // active color (white)
                tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.6)', // inactive color (semi-transparent white)
                tabBarStyle: {
                    backgroundColor: '#667eea', // tab bar background (purple from gradient)
                    borderTopWidth: 0,
                    elevation: 5,
                    height: 80,
                    paddingTop: 10,
                    paddingBottom: 5,
                    // borderTopLeftRadius: 20,
                    // borderTopRightRadius: 20,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
            })}
        >
            <Tab.Screen name="Home" component={HomePage} />
            <Tab.Screen name="AboutMe" component={AboutMeScreen} />
            <Tab.Screen name="SkillScreen" component={SkillScreen} />
            <Tab.Screen name="ServiceScreen" component={ServiceScreen} />
            <Tab.Screen name="ContactMe" component={ContactScreen} />
        </Tab.Navigator>
    )
}