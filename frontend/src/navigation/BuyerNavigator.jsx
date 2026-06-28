import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BuyerHomeScreen from '../screens/buyer/BuyerHomeScreen';
import FavoritesScreen from '../screens/buyer/FavoritesScreen';
import PostRequirementScreen from '../screens/buyer/PostRequirementScreen';
import PlotDetailsScreen from '../screens/buyer/PlotDetailsScreen';
import SearchResultsScreen from '../screens/buyer/SearchResultsScreen';
import ProfileScreen from '../screens/common/ProfileScreen';
import colors from '../constants/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function BuyerTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: { borderTopColor: colors.border },
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
      }}
    >
      <Tab.Screen name="Home" component={BuyerHomeScreen} options={{ tabBarIcon: () => <TabIcon icon="🏠" />, title: 'Explore' }} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} options={{ tabBarIcon: () => <TabIcon icon="❤️" /> }} />
      <Tab.Screen name="Requirement" component={PostRequirementScreen} options={{ tabBarIcon: () => <TabIcon icon="📝" />, title: 'Post Requirement' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: () => <TabIcon icon="👤" /> }} />
    </Tab.Navigator>
  );
}

function TabIcon({ icon }) {
  return <>{icon}</>;
}

export default function BuyerNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
      }}
    >
      <Stack.Screen name="BuyerTabs" component={BuyerTabs} options={{ headerShown: false }} />
      <Stack.Screen name="PlotDetails" component={PlotDetailsScreen} options={{ title: 'Plot Details' }} />
      <Stack.Screen name="SearchResults" component={SearchResultsScreen} options={{ title: 'Search Results' }} />
    </Stack.Navigator>
  );
}
