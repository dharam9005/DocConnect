import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import HomeScreen       from './src/screens/HomeScreen';
import DoctorListScreen from './src/screens/DoctorListScreen';
import BookingScreen    from './src/screens/BookingScreen';
import ConfirmScreen    from './src/screens/ConfirmScreen';
import AppointmentsScreen from './src/screens/AppointmentsScreen';
import ProfileScreen    from './src/screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab   = createBottomTabNavigator();

const COLORS = { primary: '#1a56a0', bg: '#f0f4ff' };

function TabIcon({ name, focused }) {
  const icons = { Home: '🏠', Appointments: '📅', Profile: '👤' };
  return <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{icons[name]}</Text>;
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#718096',
        tabBarStyle: { paddingBottom: 6, paddingTop: 4, height: 58 },
        tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
      })}
    >
      <Tab.Screen name="Home"         component={HomeScreen} />
      <Tab.Screen name="Appointments" component={AppointmentsScreen} />
      <Tab.Screen name="Profile"      component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main"       component={MainTabs} />
        <Stack.Screen name="DoctorList" component={DoctorListScreen} />
        <Stack.Screen name="Booking"    component={BookingScreen} />
        <Stack.Screen name="Confirm"    component={ConfirmScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
