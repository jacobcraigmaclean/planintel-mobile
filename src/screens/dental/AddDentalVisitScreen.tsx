import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, useTheme, TextInput, Button, SegmentedButtons } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import type { HealthStackScreenProps } from '../../navigation/types';

export default function AddDentalVisitScreen({ route, navigation }: HealthStackScreenProps<'AddDentalVisit'>) {
  const theme = useTheme();
  const { visitId } = route.params;
  const isEditing = !!visitId;

  const [visitType, setVisitType] = useState<'cleaning' | 'exam' | 'treatment' | 'emergency'>('cleaning');
  const [date, setDate] = useState(new Date());
  const [dentist, setDentist] = useState('');
  const [facility, setFacility] = useState('');
  const [reason, setReason] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [treatment, setTreatment] = useState('');
  const [nextVisitDate, setNextVisitDate] = useState(new Date());
  const [hasNextVisit, setHasNextVisit] = useState(false);
  const [cost, setCost] = useState('');
  const [insuranceCovered, setInsuranceCovered] = useState('');
  const [notes, setNotes] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showNextVisitPicker, setShowNextVisitPicker] = useState(false);

  useEffect(() => {
    if (isEditing) {
      loadVisit();
    }
  }, [visitId]);

  const loadVisit = () => {
    // In production, fetch from Supabase
    // For now, load mock data for editing
    setVisitType('cleaning');
    setDate(new Date('2024-12-01'));
    setDentist('Dr. Jennifer Martinez');
    setFacility('Bright Smile Dental');
    setReason('Routine cleaning and exam');
    setDiagnosis('Good oral health');
    setTreatment('Professional cleaning, fluoride treatment');
    setHasNextVisit(true);
    setNextVisitDate(new Date('2025-06-01'));
    setCost('150');
    setInsuranceCovered('150');
    setNotes('No cavities detected');
  };

  const handleSave = async () => {
    if (!reason.trim()) {
      Alert.alert('Validation Error', 'Please enter a reason for the visit');
      return;
    }

    if (!dentist.trim()) {
      Alert.alert('Validation Error', 'Please enter the dentist name');
      return;
    }

    // In production, save to Supabase
    Alert.alert(
      'Success',
      `Visit ${isEditing ? 'updated' : 'added'} successfully`,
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
      'Delete Visit',
      'Are you sure you want to delete this dental visit?',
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
            {isEditing ? 'Edit Dental Visit' : 'Add New Visit'}
          </Text>

          <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8, marginBottom: 8 }}>
            Visit Type
          </Text>
          <SegmentedButtons
            value={visitType}
            onValueChange={(value) => setVisitType(value as typeof visitType)}
            buttons={[
              { value: 'cleaning', label: 'Cleaning' },
              { value: 'exam', label: 'Exam' },
              { value: 'treatment', label: 'Treatment' },
              { value: 'emergency', label: 'Emergency' },
            ]}
            style={styles.segmentedButtons}
          />

          <View style={styles.dateSection}>
            <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
              Visit Date
            </Text>
            <Button
              mode="outlined"
              icon="calendar"
              onPress={() => setShowDatePicker(true)}
              style={styles.dateButton}
            >
              {formatDate(date)}
            </Button>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              onChange={(event, selectedDate) => {
                setShowDatePicker(false);
                if (selectedDate) {
                  setDate(selectedDate);
                }
              }}
            />
          )}

          <TextInput
            label="Reason for Visit *"
            value={reason}
            onChangeText={setReason}
            mode="outlined"
            style={styles.input}
            placeholder="e.g., Routine cleaning"
          />

          <TextInput
            label="Dentist Name *"
            value={dentist}
            onChangeText={setDentist}
            mode="outlined"
            style={styles.input}
            placeholder="e.g., Dr. Smith"
          />

          <TextInput
            label="Facility"
            value={facility}
            onChangeText={setFacility}
            mode="outlined"
            style={styles.input}
            placeholder="e.g., Bright Smile Dental"
          />

          <TextInput
            label="Diagnosis"
            value={diagnosis}
            onChangeText={setDiagnosis}
            mode="outlined"
            multiline
            numberOfLines={2}
            style={styles.input}
          />

          <TextInput
            label="Treatment Provided"
            value={treatment}
            onChangeText={setTreatment}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={styles.input}
          />

          <View style={styles.costRow}>
            <TextInput
              label="Total Cost"
              value={cost}
              onChangeText={setCost}
              mode="outlined"
              keyboardType="decimal-pad"
              style={[styles.input, { flex: 1, marginRight: 8 }]}
              left={<TextInput.Affix text="$" />}
            />
            <TextInput
              label="Insurance Covered"
              value={insuranceCovered}
              onChangeText={setInsuranceCovered}
              mode="outlined"
              keyboardType="decimal-pad"
              style={[styles.input, { flex: 1, marginLeft: 8 }]}
              left={<TextInput.Affix text="$" />}
            />
          </View>

          <View style={styles.checkboxSection}>
            <Button
              mode={hasNextVisit ? 'contained' : 'outlined'}
              onPress={() => setHasNextVisit(!hasNextVisit)}
              style={styles.checkboxButton}
            >
              {hasNextVisit ? 'Has Next Visit Date' : 'No Next Visit Scheduled'}
            </Button>
          </View>

          {hasNextVisit && (
            <View style={styles.dateSection}>
              <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
                Next Visit Date
              </Text>
              <Button
                mode="outlined"
                icon="calendar"
                onPress={() => setShowNextVisitPicker(true)}
                style={styles.dateButton}
              >
                {formatDate(nextVisitDate)}
              </Button>
            </View>
          )}

          {showNextVisitPicker && (
            <DateTimePicker
              value={nextVisitDate}
              mode="date"
              onChange={(event, selectedDate) => {
                setShowNextVisitPicker(false);
                if (selectedDate) {
                  setNextVisitDate(selectedDate);
                }
              }}
            />
          )}

          <TextInput
            label="Notes"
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
          Delete Visit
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
  costRow: {
    flexDirection: 'row',
  },
  checkboxSection: {
    marginBottom: 16,
  },
  checkboxButton: {
    marginBottom: 8,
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
