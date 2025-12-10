import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, List, Chip, FAB } from 'react-native-paper';
import type { RecordsStackScreenProps } from '../../navigation/types';

export default function FamilyHistoryScreen({ navigation }: RecordsStackScreenProps<'FamilyHistory'>) {
  const theme = useTheme();

  const familyHistory = [
    { id: '1', relation: 'Father', condition: 'Type 2 Diabetes', ageOfOnset: '55', status: 'current' },
    { id: '2', relation: 'Mother', condition: 'Hypertension', ageOfOnset: '60', status: 'current' },
    { id: '3', relation: 'Maternal Grandmother', condition: 'Breast Cancer', ageOfOnset: '68', status: 'history' },
    { id: '4', relation: 'Paternal Grandfather', condition: 'Heart Disease', ageOfOnset: '72', status: 'history' },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Card style={styles.headerCard}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
            Family Health History
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Track hereditary conditions to help assess your health risks
          </Text>
        </Card.Content>
      </Card>

      {familyHistory.map((item) => (
        <Card key={item.id} style={styles.card}>
          <Card.Content>
            <View style={styles.header}>
              <View style={{ flex: 1 }}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {item.condition}
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  {item.relation}
                </Text>
              </View>
              <Chip
                style={{ backgroundColor: item.status === 'current' ? '#10B98120' : '#F3F4F6' }}
                textStyle={{ color: item.status === 'current' ? '#10B981' : theme.colors.onSurfaceVariant, fontSize: 10 }}
              >
                {item.status.toUpperCase()}
              </Chip>
            </View>
            <View style={{ marginTop: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <List.Icon icon="clock-outline" color={theme.colors.onSurfaceVariant} style={{ margin: 0, marginRight: 8 }} />
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                  Age of onset: {item.ageOfOnset} years
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      ))}

      <FAB
        icon="plus"
        label="Add History"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => {}}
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
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
