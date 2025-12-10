import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, List, Chip, FAB } from 'react-native-paper';
import type { RecordsStackScreenProps } from '../../navigation/types';

export default function ImmunizationsScreen({ navigation }: RecordsStackScreenProps<'Immunizations'>) {
  const theme = useTheme();

  const immunizations = [
    { id: '1', name: 'COVID-19 Vaccine (Pfizer)', date: '2024-03-15', provider: 'CVS Pharmacy', status: 'current' },
    { id: '2', name: 'Influenza (Flu) Vaccine', date: '2024-10-01', provider: 'Walgreens', status: 'current' },
    { id: '3', name: 'Tetanus, Diphtheria (Td)', date: '2019-05-20', provider: 'Dr. Sarah Johnson', status: 'current' },
    { id: '4', name: 'MMR (Measles, Mumps, Rubella)', date: '1995-08-10', provider: 'Childhood Immunization', status: 'current' },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Card style={styles.headerCard}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
            Immunization History
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Keep your vaccination records up to date
          </Text>
        </Card.Content>
      </Card>

      {immunizations.map((item) => (
        <Card key={item.id} style={styles.card}>
          <Card.Content>
            <View style={styles.header}>
              <View style={{ flex: 1 }}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {item.name}
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  {item.provider}
                </Text>
              </View>
              <Chip style={{ backgroundColor: '#10B98120' }} textStyle={{ color: '#10B981', fontSize: 10 }}>
                {item.status.toUpperCase()}
              </Chip>
            </View>
            <View style={{ marginTop: 12 }}>
              <List.Icon icon="calendar" color={theme.colors.primary} style={{ margin: 0, marginRight: 8 }} />
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                {new Date(item.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </Text>
            </View>
          </Card.Content>
        </Card>
      ))}

      <FAB
        icon="plus"
        label="Add Record"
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
