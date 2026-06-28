import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DealerDashboardScreen from '../screens/dealer/DealerDashboardScreen';
import DealerInquiriesScreen from '../screens/dealer/DealerInquiriesScreen';
import AddPlotScreen from '../screens/dealer/AddPlotScreen';
import EditPlotScreen from '../screens/dealer/EditPlotScreen';
import ProfileScreen from '../screens/common/ProfileScreen';
import colors from '../constants/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function DealerTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
      }}
    >
      <Tab.Screen name="Dashboard" component={DealerDashboardScreen} options={{ tabBarIcon: () => '📊' }} />
      <Tab.Screen name="Inquiries" component={DealerInquiriesScreen} options={{ tabBarIcon: () => '💬' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: () => '👤' }} />
    </Tab.Navigator>
  );
}

export default function DealerNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
      }}
    >
      <Stack.Screen name="DealerTabs" component={DealerTabs} options={{ headerShown: false }} />
      <Stack.Screen name="AddPlot" component={AddPlotScreen} options={{ title: 'Add Plot' }} />
      <Stack.Screen name="EditPlot" component={EditPlotScreen} options={{ title: 'Edit Plot' }} />
    </Stack.Navigator>
  );
}
