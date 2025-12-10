import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from 'react-native-paper';
import type { HealthStackParamList } from './types';
import HealthMenuScreen from '../screens/health/HealthMenuScreen';
import MedicalDashboardScreen from '../screens/medical/MedicalDashboardScreen';
import DentalDashboardScreen from '../screens/dental/DentalDashboardScreen';
import VisionDashboardScreen from '../screens/vision/VisionDashboardScreen';
import VitalsScreen from '../screens/medical/VitalsScreen';
import AddVitalScreen from '../screens/medical/AddVitalScreen';
import LabResultsScreen from '../screens/medical/LabResultsScreen';
import ConditionsScreen from '../screens/medical/ConditionsScreen';
import AddConditionScreen from '../screens/medical/AddConditionScreen';
import ProceduresScreen from '../screens/medical/ProceduresScreen';
import DentalVisitsScreen from '../screens/dental/DentalVisitsScreen';
import AddDentalVisitScreen from '../screens/dental/AddDentalVisitScreen';
import XRaysScreen from '../screens/dental/XRaysScreen';
import ToothChartScreen from '../screens/dental/ToothChartScreen';
import EyeExamsScreen from '../screens/vision/EyeExamsScreen';
import AddEyeExamScreen from '../screens/vision/AddEyeExamScreen';
import PrescriptionsHistoryScreen from '../screens/vision/PrescriptionsHistoryScreen';
import OrderContactsScreen from '../screens/vision/OrderContactsScreen';

const Stack = createNativeStackNavigator<HealthStackParamList>();

export default function HealthStackNavigator() {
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
        name="HealthMenu"
        component={HealthMenuScreen}
        options={{
          title: 'Health',
        }}
      />
      <Stack.Screen
        name="MedicalDashboard"
        component={MedicalDashboardScreen}
        options={{
          title: 'Medical',
        }}
      />
      <Stack.Screen
        name="DentalDashboard"
        component={DentalDashboardScreen}
        options={{
          title: 'Dental',
        }}
      />
      <Stack.Screen
        name="VisionDashboard"
        component={VisionDashboardScreen}
        options={{
          title: 'Vision',
        }}
      />
      <Stack.Screen
        name="Vitals"
        component={VitalsScreen}
        options={{
          title: 'Vitals & Measurements',
        }}
      />
      <Stack.Screen
        name="AddVital"
        component={AddVitalScreen}
        options={{
          title: 'Add Vital Reading',
        }}
      />
      <Stack.Screen
        name="LabResults"
        component={LabResultsScreen}
        options={{
          title: 'Lab Results',
        }}
      />
      <Stack.Screen
        name="Conditions"
        component={ConditionsScreen}
        options={{
          title: 'Conditions',
        }}
      />
      <Stack.Screen
        name="AddCondition"
        component={AddConditionScreen}
        options={{
          title: 'Condition',
        }}
      />
      <Stack.Screen
        name="Procedures"
        component={ProceduresScreen}
        options={{
          title: 'Procedures & Visits',
        }}
      />
      <Stack.Screen
        name="DentalVisits"
        component={DentalVisitsScreen}
        options={{
          title: 'Dental Visits',
        }}
      />
      <Stack.Screen
        name="AddDentalVisit"
        component={AddDentalVisitScreen}
        options={{
          title: 'Dental Visit',
        }}
      />
      <Stack.Screen
        name="XRays"
        component={XRaysScreen}
        options={{
          title: 'X-Rays',
        }}
      />
      <Stack.Screen
        name="ToothChart"
        component={ToothChartScreen}
        options={{
          title: 'Tooth Chart',
        }}
      />
      <Stack.Screen
        name="EyeExams"
        component={EyeExamsScreen}
        options={{
          title: 'Eye Exams',
        }}
      />
      <Stack.Screen
        name="AddEyeExam"
        component={AddEyeExamScreen}
        options={{
          title: 'Eye Exam',
        }}
      />
      <Stack.Screen
        name="PrescriptionsHistory"
        component={PrescriptionsHistoryScreen}
        options={{
          title: 'Prescriptions',
        }}
      />
      <Stack.Screen
        name="OrderContacts"
        component={OrderContactsScreen}
        options={{
          title: 'Order Contacts',
        }}
      />
    </Stack.Navigator>
  );
}
