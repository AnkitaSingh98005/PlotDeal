import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';
import ListingApprovalScreen from '../screens/admin/ListingApprovalScreen';
import DealerVerificationScreen from '../screens/admin/DealerVerificationScreen';
import ProfileScreen from '../screens/common/ProfileScreen';
import colors from '../constants/colors';

const Stack = createNativeStackNavigator();

export default function AdminNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} options={{ title: 'Admin' }} />
      <Stack.Screen name="ListingApproval" component={ListingApprovalScreen} options={{ title: 'Listing Approvals' }} />
      <Stack.Screen name="DealerVerification" component={DealerVerificationScreen} options={{ title: 'Verify Dealers' }} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}
