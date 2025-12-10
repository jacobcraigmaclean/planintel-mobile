import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, TextInput, Button } from 'react-native-paper';
import type { RecordsStackScreenProps } from '../../navigation/types';

export default function AddMedicationScreen({ navigation, route }: RecordsStackScreenProps<'AddMedication'>) {
  const { medicationId } = route.params;
  const theme = useTheme();

  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('');
  const [prescriber, setPrescriber] = useState('');

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 16 }}>
            {medicationId ? 'Edit Medication' : 'Add New Medication'}
          </Text>

          <TextInput
            label="Medication Name"
            value={name}
            onChangeText={setName}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Dosage"
            value={dosage}
            onChangeText={setDosage}
            mode="outlined"
            placeholder="e.g., 10mg, 1 tablet"
            style={styles.input}
          />

          <TextInput
            label="Frequency"
            value={frequency}
            onChangeText={setFrequency}
            mode="outlined"
            placeholder="e.g., Once daily, Twice daily"
            style={styles.input}
          />

          <TextInput
            label="Prescribed By"
            value={prescriber}
            onChangeText={setPrescriber}
            mode="outlined"
            placeholder="e.g., Dr. Smith"
            style={styles.input}
          />

          <Button
            mode="contained"
            onPress={() => navigation.goBack()}
            style={styles.button}
          >
            Save Medication
          </Button>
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
  },
  card: {
    marginBottom: 16,
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
  },
});
