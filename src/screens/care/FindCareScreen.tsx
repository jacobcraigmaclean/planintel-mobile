import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, List } from 'react-native-paper';
import type { CareStackScreenProps } from '../../navigation/types';

interface CareOption {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  screen: keyof any;
}

export default function FindCareScreen({ navigation }: CareStackScreenProps<'FindCare'>) {
  const theme = useTheme();

  const careOptions: CareOption[] = [
    {
      id: '1',
      title: 'Find a Doctor',
      description: 'Search for primary care physicians and specialists',
      icon: 'doctor',
      color: theme.colors.primary,
      screen: 'ProviderSearch',
    },
    {
      id: '2',
      title: 'Urgent Care',
      description: 'Find nearby urgent care facilities for non-emergency needs',
      icon: 'hospital-box',
      color: '#F59E0B',
      screen: 'ProviderSearch',
    },
    {
      id: '3',
      title: 'Emergency Care',
      description: 'Locate the nearest emergency room',
      icon: 'ambulance',
      color: '#EF4444',
      screen: 'ProviderSearch',
    },
    {
      id: '4',
      title: 'Virtual Visit',
      description: 'Connect with a healthcare provider online',
      icon: 'video',
      color: '#10B981',
      screen: 'BookAppointment',
    },
    {
      id: '5',
      title: 'Specialty Care',
      description: 'Find specialists for specific conditions',
      icon: 'stethoscope',
      color: '#8B5CF6',
      screen: 'ProviderSearch',
    },
    {
      id: '6',
      title: 'Mental Health',
      description: 'Find therapists, counselors, and psychiatrists',
      icon: 'head-heart',
      color: '#EC4899',
      screen: 'ProviderSearch',
    },
    {
      id: '7',
      title: 'Dental Care',
      description: 'Search for dentists and dental specialists',
      icon: 'tooth',
      color: '#06B6D4',
      screen: 'ProviderSearch',
    },
    {
      id: '8',
      title: 'Vision Care',
      description: 'Find optometrists and ophthalmologists',
      icon: 'eye',
      color: '#6366F1',
      screen: 'ProviderSearch',
    },
    {
      id: '9',
      title: 'Pharmacy',
      description: 'Locate pharmacies and refill prescriptions',
      icon: 'pill',
      color: '#14B8A6',
      screen: 'ProviderSearch',
    },
    {
      id: '10',
      title: 'Lab & Imaging',
      description: 'Find locations for lab tests and imaging services',
      icon: 'test-tube',
      color: '#F97316',
      screen: 'ProviderSearch',
    },
  ];

  const handleOptionPress = (option: CareOption) => {
    if (option.screen === 'ProviderSearch') {
      navigation.navigate('ProviderSearch');
    } else if (option.screen === 'BookAppointment') {
      navigation.navigate('BookAppointment', {});
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Card style={styles.headerCard}>
        <Card.Content>
          <View style={styles.headerContent}>
            <List.Icon icon="heart-pulse" color={theme.colors.primary} size={48} />
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                Find Care
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                Quickly find the healthcare services you need
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {careOptions.map((option) => (
        <Card
          key={option.id}
          style={styles.optionCard}
          onPress={() => handleOptionPress(option)}
        >
          <Card.Content>
            <View style={styles.optionContent}>
              <View style={[styles.iconContainer, { backgroundColor: `${option.color}20` }]}>
                <List.Icon icon={option.icon} color={option.color} size={32} style={{ margin: 0 }} />
              </View>
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {option.title}
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  {option.description}
                </Text>
              </View>
              <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} style={{ margin: 0 }} />
            </View>
          </Card.Content>
        </Card>
      ))}

      <Card style={styles.emergencyCard}>
        <Card.Content>
          <View style={styles.emergencyContent}>
            <List.Icon icon="alert-circle" color="#EF4444" size={32} />
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text variant="titleMedium" style={{ color: '#EF4444', fontWeight: '600' }}>
                Emergency?
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, marginTop: 4 }}>
                If this is a life-threatening emergency, call 911 immediately.
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 32,
  },
  headerCard: {
    marginBottom: 24,
    backgroundColor: '#F3F4F6',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionCard: {
    marginBottom: 12,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emergencyCard: {
    marginTop: 12,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  emergencyContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
