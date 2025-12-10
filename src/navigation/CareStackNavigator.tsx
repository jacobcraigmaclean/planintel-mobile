import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from 'react-native-paper';
import type { CareStackParamList } from './types';
import AppointmentsScreen from '../screens/care/AppointmentsScreen';
import AppointmentDetailsScreen from '../screens/care/AppointmentDetailsScreen';
import BookAppointmentScreen from '../screens/care/BookAppointmentScreen';
import ProviderSearchScreen from '../screens/care/ProviderSearchScreen';
import ProviderDetailsScreen from '../screens/care/ProviderDetailsScreen';
import FindCareScreen from '../screens/care/FindCareScreen';

const Stack = createNativeStackNavigator<CareStackParamList>();

export default function CareStackNavigator() {
  const theme = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="Appointments"
        component={AppointmentsScreen}
        options={{
          title: 'Appointments',
        }}
      />
      <Stack.Screen
        name="AppointmentDetails"
        component={AppointmentDetailsScreen}
        options={{
          title: 'Appointment Details',
        }}
      />
      <Stack.Screen
        name="BookAppointment"
        component={BookAppointmentScreen}
        options={{
          title: 'Book Appointment',
        }}
      />
      <Stack.Screen
        name="ProviderSearch"
        component={ProviderSearchScreen}
        options={{
          title: 'Find a Provider',
        }}
      />
      <Stack.Screen
        name="ProviderDetails"
        component={ProviderDetailsScreen}
        options={{
          title: 'Provider Details',
        }}
      />
      <Stack.Screen
        name="FindCare"
        component={FindCareScreen}
        options={{
          title: 'Find Care',
        }}
      />
    </Stack.Navigator>
  );
}
