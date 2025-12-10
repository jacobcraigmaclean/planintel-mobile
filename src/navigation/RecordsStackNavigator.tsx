import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from 'react-native-paper';
import type { RecordsStackParamList } from './types';
import RecordsMenuScreen from '../screens/records/RecordsMenuScreen';
import InsuranceScreen from '../screens/records/InsuranceScreen';
import DocumentsScreen from '../screens/records/DocumentsScreen';
import DocumentDetailsScreen from '../screens/records/DocumentDetailsScreen';
import ImmunizationsScreen from '../screens/records/ImmunizationsScreen';
import AllergiesScreen from '../screens/records/AllergiesScreen';
import MedicationsScreen from '../screens/records/MedicationsScreen';
import AddMedicationScreen from '../screens/records/AddMedicationScreen';
import FamilyHistoryScreen from '../screens/records/FamilyHistoryScreen';

const Stack = createNativeStackNavigator<RecordsStackParamList>();

export default function RecordsStackNavigator() {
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
        name="RecordsMenu"
        component={RecordsMenuScreen}
        options={{
          title: 'Records',
        }}
      />
      <Stack.Screen
        name="Insurance"
        component={InsuranceScreen}
        options={{
          title: 'Insurance',
        }}
      />
      <Stack.Screen
        name="Documents"
        component={DocumentsScreen}
        options={{
          title: 'Documents',
        }}
      />
      <Stack.Screen
        name="DocumentDetails"
        component={DocumentDetailsScreen}
        options={{
          title: 'Document Details',
        }}
      />
      <Stack.Screen
        name="Immunizations"
        component={ImmunizationsScreen}
        options={{
          title: 'Immunizations',
        }}
      />
      <Stack.Screen
        name="Allergies"
        component={AllergiesScreen}
        options={{
          title: 'Allergies',
        }}
      />
      <Stack.Screen
        name="Medications"
        component={MedicationsScreen}
        options={{
          title: 'Medications',
        }}
      />
      <Stack.Screen
        name="AddMedication"
        component={AddMedicationScreen}
        options={{
          title: 'Medication',
        }}
      />
      <Stack.Screen
        name="FamilyHistory"
        component={FamilyHistoryScreen}
        options={{
          title: 'Family History',
        }}
      />
    </Stack.Navigator>
  );
}
