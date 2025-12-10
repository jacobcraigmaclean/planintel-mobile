import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Onboarding: undefined;
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainStackParamList>;
};

export type AuthStackParamList = {
  SignIn: undefined;
  SignUp?: undefined;
  ForgotPassword?: undefined;
};

export type MainStackParamList = {
  Home: undefined;
  GlobalSearch: undefined;
  Notifications: undefined;
  Messages: undefined;
  MessageThread: { conversationId: string };
  Settings: undefined;
  EditProfile: undefined;
  InsuranceCards: undefined;
  ProviderSearch: undefined;
  ProviderDetails: { providerId: string };
  HealthRecords: undefined;
  Profile: undefined;
  Appointments: undefined;
  AppointmentDetails: { appointmentId: string };
  BookAppointment: { appointmentId?: string };
  Medications: undefined;
  MedicationDetails: { medicationId: string };
  AddMedication: { medicationId?: string };
  ComparePrices: { medicationId: string };
  HealthAnalytics: undefined;
  MedicalCoverage: undefined;
  DentalCoverage: undefined;
  VisionCoverage: undefined;
  Claims: undefined;
  ClaimDetails: { claimId: string };
  HealthcarePayments: undefined;
  CostEstimates: undefined;
  PolicyLibrary: undefined;
  PrescriptionsPharmacies: undefined;
  FamilyManagement: undefined;
  AskPlanIntel: undefined;
};

export type HealthStackParamList = {
  HealthMenu: undefined;
  MedicalDashboard: undefined;
  DentalDashboard: undefined;
  VisionDashboard: undefined;
  Vitals: undefined;
  AddVital: undefined;
  LabResults: undefined;
  LabResultDetail: { labResultId: string };
  Conditions: undefined;
  AddCondition: { conditionId?: string };
  Procedures: undefined;
  DentalVisits: undefined;
  AddDentalVisit: { visitId?: string };
  XRays: undefined;
  ToothChart: undefined;
  EyeExams: undefined;
  AddEyeExam: { examId?: string };
  PrescriptionsHistory: undefined;
  OrderContacts: undefined;
};

export type CareStackParamList = {
  Appointments: undefined;
  AppointmentDetails: { appointmentId: string };
  BookAppointment: { appointmentId?: string };
  ProviderSearch: undefined;
  ProviderDetails: { providerId: string };
  FindCare: undefined;
};

export type RecordsStackParamList = {
  RecordsMenu: undefined;
  Insurance: undefined;
  Documents: undefined;
  DocumentDetails: { documentId: string };
  Immunizations: undefined;
  Allergies: undefined;
  Medications: undefined;
  AddMedication: { medicationId?: string };
  FamilyHistory: undefined;
};

export type BottomTabParamList = {
  HomeTab: NavigatorScreenParams<MainStackParamList>;
  HealthTab: NavigatorScreenParams<HealthStackParamList>;
  CareTab: NavigatorScreenParams<CareStackParamList>;
  RecordsTab: NavigatorScreenParams<RecordsStackParamList>;
  ProfileTab: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type MainStackScreenProps<T extends keyof MainStackParamList> =
  NativeStackScreenProps<MainStackParamList, T>;

export type HealthStackScreenProps<T extends keyof HealthStackParamList> =
  NativeStackScreenProps<HealthStackParamList, T>;

export type CareStackScreenProps<T extends keyof CareStackParamList> =
  NativeStackScreenProps<CareStackParamList, T>;

export type RecordsStackScreenProps<T extends keyof RecordsStackParamList> =
  NativeStackScreenProps<RecordsStackParamList, T>;
