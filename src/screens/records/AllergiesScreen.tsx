import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, List, Chip, FAB } from 'react-native-paper';
import type { RecordsStackScreenProps} from '../../navigation/types';

export default function AllergiesScreen({ navigation }: RecordsStackScreenProps<'Allergies'>) {
  const theme = useTheme();

  const allergies = [
    { id: '1', name: 'Penicillin', severity: 'severe', reaction: 'Anaphylaxis', diagnosed: '2010-03-15' },
    { id: '2', name: 'Peanuts', severity: 'severe', reaction: 'Hives, difficulty breathing', diagnosed: '1995-06-20' },
    { id: '3', name: 'Pollen (Seasonal)', severity: 'moderate', reaction: 'Sneezing, watery eyes', diagnosed: '2005-04-10' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe':
        return '#EF4444';
      case 'moderate':
        return '#F59E0B';
      case 'mild':
        return '#10B981';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Card style={styles.warningCard}>
        <Card.Content>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <List.Icon icon="alert" color="#EF4444" size={32} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text variant="titleSmall" style={{ color: '#EF4444', fontWeight: '600' }}>
                Important Medical Information
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurface, marginTop: 4 }}>
                Make sure to inform all healthcare providers about your allergies
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {allergies.map((item) => (
        <Card key={item.id} style={styles.card}>
          <Card.Content>
            <View style={styles.header}>
              <View style={{ flex: 1 }}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {item.name}
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  Diagnosed: {new Date(item.diagnosed).getFullYear()}
                </Text>
              </View>
              <Chip
                style={{ backgroundColor: `${getSeverityColor(item.severity)}20` }}
                textStyle={{ color: getSeverityColor(item.severity), fontSize: 10, fontWeight: '600' }}
              >
                {item.severity.toUpperCase()}
              </Chip>
            </View>
            <View style={{ marginTop: 12 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Reaction
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, marginTop: 4 }}>
                {item.reaction}
              </Text>
            </View>
          </Card.Content>
        </Card>
      ))}

      <FAB
        icon="plus"
        label="Add Allergy"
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
  warningCard: {
    marginBottom: 16,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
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
