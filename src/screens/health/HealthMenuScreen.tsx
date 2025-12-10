import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, List } from 'react-native-paper';
import type { HealthStackScreenProps } from '../../navigation/types';

export default function HealthMenuScreen({ navigation }: HealthStackScreenProps<'HealthMenu'>) {
  const theme = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Text variant="headlineMedium" style={[styles.title, { color: theme.colors.onBackground }]}>
        Your Health
      </Text>
      <Text variant="bodyMedium" style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
        Choose a health category to view your information
      </Text>

      <Card style={styles.card}>
        <List.Item
          title="Medical"
          description="View your medical health, vitals, and primary care"
          left={() => <List.Icon icon="heart-pulse" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
          titleStyle={{ color: theme.colors.onSurface, fontWeight: '600' }}
          descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
          onPress={() => navigation.navigate('MedicalDashboard')}
          style={styles.listItem}
        />
        <List.Item
          title="Dental"
          description="Access your dental records and dentist information"
          left={() => <List.Icon icon="tooth" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
          titleStyle={{ color: theme.colors.onSurface, fontWeight: '600' }}
          descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
          onPress={() => navigation.navigate('DentalDashboard')}
          style={styles.listItem}
        />
        <List.Item
          title="Vision"
          description="Review your eye health and vision prescriptions"
          left={() => <List.Icon icon="eye" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
          titleStyle={{ color: theme.colors.onSurface, fontWeight: '600' }}
          descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
          onPress={() => navigation.navigate('VisionDashboard')}
          style={styles.listItem}
        />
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
  },
  title: {
    marginBottom: 8,
    fontWeight: 'bold',
  },
  subtitle: {
    marginBottom: 24,
  },
  card: {
    padding: 8,
  },
  listItem: {
    paddingVertical: 8,
  },
});
