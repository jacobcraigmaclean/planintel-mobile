import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, useTheme, TextInput, Button, SegmentedButtons } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import type { HealthStackScreenProps } from '../../navigation/types';

export default function AddConditionScreen({ route, navigation }: HealthStackScreenProps<'AddCondition'>) {
  const theme = useTheme();
  const { conditionId } = route.params;
  const isEditing = !!conditionId;

  const [name, setName] = useState('');
  const [status, setStatus] = useState<'active' | 'resolved' | 'in_remission'>('active');
  const [severity, setSeverity] = useState<'mild' | 'moderate' | 'severe'>('mild');
  const [icd10Code, setIcd10Code] = useState('');
  const [diagnosedDate, setDiagnosedDate] = useState(new Date());
  const [resolvedDate, setResolvedDate] = useState(new Date());
  const [diagnosingProvider, setDiagnosingProvider] = useState('');
  const [notes, setNotes] = useState('');
  const [showDiagnosedDatePicker, setShowDiagnosedDatePicker] = useState(false);
  const [showResolvedDatePicker, setShowResolvedDatePicker] = useState(false);

  useEffect(() => {
    if (isEditing) {
      loadCondition();
    }
  }, [conditionId]);

  const loadCondition = () => {
    // In production, fetch from Supabase
    // For now, load mock data for editing
    setName('Type 2 Diabetes Mellitus');
    setStatus('active');
    setSeverity('moderate');
    setIcd10Code('E11.9');
    setDiagnosedDate(new Date('2020-03-15'));
    setDiagnosingProvider('Dr. Sarah Johnson');
    setNotes('Well controlled with medication');
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Please enter a condition name');
      return;
    }

    // In production, save to Supabase
    Alert.alert(
      'Success',
      `Condition ${isEditing ? 'updated' : 'added'} successfully`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Condition',
      'Are you sure you want to delete this condition?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            // In production, delete from Supabase
            navigation.goBack();
          },
        },
      ]
    );
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold', marginBottom: 16 }}>
            {isEditing ? 'Edit Condition' : 'Add New Condition'}
          </Text>

          <TextInput
            label="Condition Name *"
            value={name}
            onChangeText={setName}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="ICD-10 Code (optional)"
            value={icd10Code}
            onChangeText={setIcd10Code}
            mode="outlined"
            style={styles.input}
            placeholder="e.g., E11.9"
          />

          <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 16, marginBottom: 8 }}>
            Status
          </Text>
          <SegmentedButtons
            value={status}
            onValueChange={(value) => setStatus(value as typeof status)}
            buttons={[
              { value: 'active', label: 'Active' },
              { value: 'in_remission', label: 'In Remission' },
              { value: 'resolved', label: 'Resolved' },
            ]}
            style={styles.segmentedButtons}
          />

          <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 16, marginBottom: 8 }}>
            Severity
          </Text>
          <SegmentedButtons
            value={severity}
            onValueChange={(value) => setSeverity(value as typeof severity)}
            buttons={[
              { value: 'mild', label: 'Mild' },
              { value: 'moderate', label: 'Moderate' },
              { value: 'severe', label: 'Severe' },
            ]}
            style={styles.segmentedButtons}
          />

          <View style={styles.dateSection}>
            <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
              Diagnosed Date
            </Text>
            <Button
              mode="outlined"
              icon="calendar"
              onPress={() => setShowDiagnosedDatePicker(true)}
              style={styles.dateButton}
            >
              {formatDate(diagnosedDate)}
            </Button>
          </View>

          {showDiagnosedDatePicker && (
            <DateTimePicker
              value={diagnosedDate}
              mode="date"
              onChange={(event, selectedDate) => {
                setShowDiagnosedDatePicker(false);
                if (selectedDate) {
                  setDiagnosedDate(selectedDate);
                }
              }}
            />
          )}

          {status === 'resolved' && (
            <View style={styles.dateSection}>
              <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
                Resolved Date
              </Text>
              <Button
                mode="outlined"
                icon="calendar"
                onPress={() => setShowResolvedDatePicker(true)}
                style={styles.dateButton}
              >
                {formatDate(resolvedDate)}
              </Button>
            </View>
          )}

          {showResolvedDatePicker && (
            <DateTimePicker
              value={resolvedDate}
              mode="date"
              onChange={(event, selectedDate) => {
                setShowResolvedDatePicker(false);
                if (selectedDate) {
                  setResolvedDate(selectedDate);
                }
              }}
            />
          )}

          <TextInput
            label="Diagnosing Provider (optional)"
            value={diagnosingProvider}
            onChangeText={setDiagnosingProvider}
            mode="outlined"
            style={styles.input}
            placeholder="e.g., Dr. Smith"
          />

          <TextInput
            label="Notes (optional)"
            value={notes}
            onChangeText={setNotes}
            mode="outlined"
            multiline
            numberOfLines={4}
            style={styles.input}
          />
        </Card.Content>
      </Card>

      <View style={styles.buttonRow}>
        <Button
          mode="outlined"
          onPress={() => navigation.goBack()}
          style={styles.actionButton}
          contentStyle={styles.buttonContent}
        >
          Cancel
        </Button>
        <Button
          mode="contained"
          icon="check"
          onPress={handleSave}
          style={styles.actionButton}
          contentStyle={styles.buttonContent}
        >
          {isEditing ? 'Update' : 'Save'}
        </Button>
      </View>

      {isEditing && (
        <Button
          mode="outlined"
          icon="delete"
          onPress={handleDelete}
          textColor="#EF4444"
          style={[styles.deleteButton, { borderColor: '#EF4444' }]}
          contentStyle={styles.buttonContent}
        >
          Delete Condition
        </Button>
      )}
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
  segmentedButtons: {
    marginBottom: 16,
  },
  dateSection: {
    marginBottom: 16,
  },
  dateButton: {
    justifyContent: 'flex-start',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  actionButton: {
    flex: 1,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  deleteButton: {
    marginBottom: 16,
  },
});
