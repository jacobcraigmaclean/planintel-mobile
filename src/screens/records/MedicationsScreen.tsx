import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, List, Chip, FAB } from 'react-native-paper';
import type { RecordsStackScreenProps } from '../../navigation/types';

export default function MedicationsScreen({ navigation }: RecordsStackScreenProps<'Medications'>) {
  const theme = useTheme();

  const medications = [
    { id: '1', name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', status: 'active', prescriber: 'Dr. Sarah Johnson', startDate: '2023-01-15' },
    { id: '2', name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', status: 'active', prescriber: 'Dr. Sarah Johnson', startDate: '2023-03-20' },
    { id: '3', name: 'Vitamin D3', dosage: '2000 IU', frequency: 'Once daily', status: 'active', prescriber: 'Self', startDate: '2024-01-01' },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Card style={styles.headerCard}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
            Current Medications
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Keep your medication list updated for your safety
          </Text>
        </Card.Content>
      </Card>

      {medications.map((item) => (
        <Card
          key={item.id}
          style={styles.card}
          onPress={() => navigation.navigate('AddMedication', { medicationId: item.id })}
        >
          <Card.Content>
            <View style={styles.header}>
              <View style={{ flex: 1 }}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {item.name}
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.primary, fontWeight: '600', marginTop: 4 }}>
                  {item.dosage}
                </Text>
              </View>
              <Chip style={{ backgroundColor: '#10B98120' }} textStyle={{ color: '#10B981', fontSize: 10, fontWeight: '600' }}>
                {item.status.toUpperCase()}
              </Chip>
            </View>

            <View style={styles.details}>
              <View style={styles.detailRow}>
                <List.Icon icon="clock-outline" color={theme.colors.onSurfaceVariant} style={styles.icon} />
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {item.frequency}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <List.Icon icon="doctor" color={theme.colors.onSurfaceVariant} style={styles.icon} />
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Prescribed by {item.prescriber}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} style={styles.icon} />
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Since {new Date(item.startDate).toLocaleDateString()}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      ))}

      <FAB
        icon="plus"
        label="Add Medication"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('AddMedication', {})}
      />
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
    paddingBottom: 80,
  },
  headerCard: {
    marginBottom: 16,
    backgroundColor: '#F3F4F6',
  },
  card: {
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  details: {
    marginTop: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  icon: {
    margin: 0,
    marginRight: 8,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
