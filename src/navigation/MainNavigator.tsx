import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from 'react-native-paper';
import type { MainStackParamList } from './types';
import HomeScreen from '../screens/home/HomeScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import MessagesScreen from '../screens/MessagesScreen';
import MessageThreadScreen from '../screens/MessageThreadScreen';
import SettingsScreen from '../screens/SettingsScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import InsuranceCardsScreen from '../screens/insurance/InsuranceCardsScreen';
import ProviderSearchScreen from '../screens/providers/ProviderSearchScreen';
import ProviderDetailsScreen from '../screens/providers/ProviderDetailsScreen';
import HealthRecordsScreen from '../screens/health/HealthRecordsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import AppointmentsScreen from '../screens/appointments/AppointmentsScreen';
import AppointmentDetailsScreen from '../screens/appointments/AppointmentDetailsScreen';
import BookAppointmentScreen from '../screens/appointments/BookAppointmentScreen';
import MedicationsScreen from '../screens/medications/MedicationsScreen';
import MedicationDetailsScreen from '../screens/medications/MedicationDetailsScreen';
import AddMedicationScreen from '../screens/medications/AddMedicationScreen';
import ComparePricesScreen from '../screens/medications/ComparePricesScreen';
import GlobalSearchScreen from '../screens/GlobalSearchScreen';
import HealthAnalyticsScreen from '../screens/health/HealthAnalyticsScreen';
import MedicalCoverageScreen from '../screens/medical/MedicalCoverageScreen';
import DentalCoverageScreen from '../screens/dental/DentalCoverageScreen';
import VisionCoverageScreen from '../screens/vision/VisionCoverageScreen';
import ClaimsScreen from '../screens/claims/ClaimsScreen';
import ClaimDetailsScreen from '../screens/claims/ClaimDetailsScreen';
import HealthcarePaymentsScreen from '../screens/payments/HealthcarePaymentsScreen';
import CostEstimatesScreen from '../screens/cost-estimates/CostEstimatesScreen';
import PolicyLibraryScreen from '../screens/policy/PolicyLibraryScreen';
import PrescriptionsPharmaciesScreen from '../screens/prescriptions/PrescriptionsPharmaciesScreen';
import FamilyManagementScreen from '../screens/family/FamilyManagementScreen';
import AskPlanIntelScreen from '../screens/ai/AskPlanIntelScreen';

const Stack = createNativeStackNavigator<MainStackParamList>();

export default function MainNavigator() {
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
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Planintel',
        }}
      />
      <Stack.Screen
        name="GlobalSearch"
        component={GlobalSearchScreen}
        options={{
          title: 'Search',
        }}
      />
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{
          title: 'Notifications',
        }}
      />
      <Stack.Screen
        name="Messages"
        component={MessagesScreen}
        options={{
          title: 'Messages',
        }}
      />
      <Stack.Screen
        name="MessageThread"
        component={MessageThreadScreen}
        options={{
          title: 'Conversation',
        }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Settings',
        }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{
          title: 'Edit Profile',
        }}
      />
      <Stack.Screen
        name="InsuranceCards"
        component={InsuranceCardsScreen}
        options={{
          title: 'Insurance Cards',
        }}
      />
      <Stack.Screen
        name="ProviderSearch"
        component={ProviderSearchScreen}
        options={{
          title: 'Find Providers',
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
        name="HealthRecords"
        component={HealthRecordsScreen}
        options={{
          title: 'Health Vault',
        }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile & Settings',
        }}
      />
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
        name="Medications"
        component={MedicationsScreen}
        options={{
          title: 'Medications',
        }}
      />
      <Stack.Screen
        name="MedicationDetails"
        component={MedicationDetailsScreen}
        options={{
          title: 'Medication Details',
        }}
      />
      <Stack.Screen
        name="AddMedication"
        component={AddMedicationScreen}
        options={{
          title: 'Add Medication',
        }}
      />
      <Stack.Screen
        name="ComparePrices"
        component={ComparePricesScreen}
        options={{
          title: 'Compare Prices',
        }}
      />
      <Stack.Screen
        name="HealthAnalytics"
        component={HealthAnalyticsScreen}
        options={{
          title: 'Health Analytics',
        }}
      />
      <Stack.Screen
        name="MedicalCoverage"
        component={MedicalCoverageScreen}
        options={{
          title: 'Medical Coverage',
        }}
      />
      <Stack.Screen
        name="DentalCoverage"
        component={DentalCoverageScreen}
        options={{
          title: 'Dental Coverage',
        }}
      />
      <Stack.Screen
        name="VisionCoverage"
        component={VisionCoverageScreen}
        options={{
          title: 'Vision Coverage',
        }}
      />
      <Stack.Screen
        name="Claims"
        component={ClaimsScreen}
        options={{
          title: 'Claims',
        }}
      />
      <Stack.Screen
        name="ClaimDetails"
        component={ClaimDetailsScreen}
        options={{
          title: 'Claim Details',
        }}
      />
      <Stack.Screen
        name="HealthcarePayments"
        component={HealthcarePaymentsScreen}
        options={{
          title: 'Healthcare Payments',
        }}
      />
      <Stack.Screen
        name="CostEstimates"
        component={CostEstimatesScreen}
        options={{
          title: 'Cost Estimates',
        }}
      />
      <Stack.Screen
        name="PolicyLibrary"
        component={PolicyLibraryScreen}
        options={{
          title: 'Policy Library',
        }}
      />
      <Stack.Screen
        name="PrescriptionsPharmacies"
        component={PrescriptionsPharmaciesScreen}
        options={{
          title: 'Prescriptions & Pharmacies',
        }}
      />
      <Stack.Screen
        name="FamilyManagement"
        component={FamilyManagementScreen}
        options={{
          title: 'Family Management',
        }}
      />
      <Stack.Screen
        name="AskPlanIntel"
        component={AskPlanIntelScreen}
        options={{
          title: 'Ask Planintel',
        }}
      />
    </Stack.Navigator>
  );
}
