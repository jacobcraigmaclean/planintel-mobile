import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, useTheme, TextInput, Button, SegmentedButtons } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import type { HealthStackScreenProps } from '../../navigation/types';

export default function AddEyeExamScreen({ route, navigation }: HealthStackScreenProps<'AddEyeExam'>) {
  const theme = useTheme();
  const { examId } = route.params;
  const isEditing = !!examId;

  const [examType, setExamType] = useState<'comprehensive' | 'routine' | 'contact_lens' | 'follow_up'>('comprehensive');
  const [date, setDate] = useState(new Date());
  const [doctor, setDoctor] = useState('');
  const [facility, setFacility] = useState('');
  const [visualAcuityOD, setVisualAcuityOD] = useState('');
  const [visualAcuityOS, setVisualAcuityOS] = useState('');

  // Right eye prescription
  const [sphereOD, setSphereOD] = useState('');
  const [cylinderOD, setCylinderOD] = useState('');
  const [axisOD, setAxisOD] = useState('');
  const [addOD, setAddOD] = useState('');

  // Left eye prescription
  const [sphereOS, setSphereOS] = useState('');
  const [cylinderOS, setCylinderOS] = useState('');
  const [axisOS, setAxisOS] = useState('');
  const [addOS, setAddOS] = useState('');

  const [findings, setFindings] = useState('');
  const [recommendations, setRecommendations] = useState('');
  const [nextExamDate, setNextExamDate] = useState(new Date());
  const [hasNextExam, setHasNextExam] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showNextExamPicker, setShowNextExamPicker] = useState(false);

  useEffect(() => {
    if (isEditing) {
      loadExam();
    }
  }, [examId]);

  const loadExam = () => {
    // In production, fetch from Supabase
    // For now, load mock data for editing
    setExamType('comprehensive');
    setDate(new Date('2024-11-15'));
    setDoctor('Dr. Emily Rodriguez');
    setFacility('Vision Care Center');
    setVisualAcuityOD('20/20');
    setVisualAcuityOS('20/20');
    setSphereOD('-1.25');
    setCylinderOD('-0.50');
    setAxisOD('180');
    setSphereOS('-1.50');
    setCylinderOS('-0.50');
    setAxisOS('175');
    setFindings('Mild myopia, otherwise healthy eyes');
    setRecommendations('Continue wearing corrective lenses, follow up in 1 year');
    setHasNextExam(true);
    setNextExamDate(new Date('2025-11-15'));
  };

  const handleSave = async () => {
    if (!doctor.trim()) {
      Alert.alert('Validation Error', 'Please enter the doctor name');
      return;
    }

    // In production, save to Supabase
    Alert.alert(
      'Success',
      `Eye exam ${isEditing ? 'updated' : 'added'} successfully`,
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
      'Delete Eye Exam',
      'Are you sure you want to delete this eye exam?',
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
            {isEditing ? 'Edit Eye Exam' : 'Add New Eye Exam'}
          </Text>

          <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8, marginBottom: 8 }}>
            Exam Type
          </Text>
          <SegmentedButtons
            value={examType}
            onValueChange={(value) => setExamType(value as typeof examType)}
            buttons={[
              { value: 'comprehensive', label: 'Comprehensive' },
              { value: 'routine', label: 'Routine' },
              { value: 'contact_lens', label: 'Contact Lens' },
              { value: 'follow_up', label: 'Follow-up' },
            ]}
            style={styles.segmentedButtons}
          />

          <View style={styles.dateSection}>
            <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
              Exam Date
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
            label="Doctor Name *"
            value={doctor}
            onChangeText={setDoctor}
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
            placeholder="e.g., Vision Care Center"
          />

          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginTop: 16, marginBottom: 12 }}>
            Visual Acuity
          </Text>

          <View style={styles.row}>
            <TextInput
              label="OD (Right Eye)"
              value={visualAcuityOD}
              onChangeText={setVisualAcuityOD}
              mode="outlined"
              style={[styles.input, { flex: 1, marginRight: 8 }]}
              placeholder="e.g., 20/20"
            />
            <TextInput
              label="OS (Left Eye)"
              value={visualAcuityOS}
              onChangeText={setVisualAcuityOS}
              mode="outlined"
              style={[styles.input, { flex: 1, marginLeft: 8 }]}
              placeholder="e.g., 20/20"
            />
          </View>

          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginTop: 16, marginBottom: 12 }}>
            Prescription - OD (Right Eye)
          </Text>

          <View style={styles.row}>
            <TextInput
              label="Sphere"
              value={sphereOD}
              onChangeText={setSphereOD}
              mode="outlined"
              keyboardType="numeric"
              style={[styles.input, { flex: 1, marginRight: 8 }]}
              placeholder="-1.25"
            />
            <TextInput
              label="Cylinder"
              value={cylinderOD}
              onChangeText={setCylinderOD}
              mode="outlined"
              keyboardType="numeric"
              style={[styles.input, { flex: 1, marginLeft: 8 }]}
              placeholder="-0.50"
            />
          </View>

          <View style={styles.row}>
            <TextInput
              label="Axis"
              value={axisOD}
              onChangeText={setAxisOD}
              mode="outlined"
              keyboardType="numeric"
              style={[styles.input, { flex: 1, marginRight: 8 }]}
              placeholder="180"
            />
            <TextInput
              label="Add (optional)"
              value={addOD}
              onChangeText={setAddOD}
              mode="outlined"
              keyboardType="numeric"
              style={[styles.input, { flex: 1, marginLeft: 8 }]}
              placeholder="+2.00"
            />
          </View>

          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginTop: 16, marginBottom: 12 }}>
            Prescription - OS (Left Eye)
          </Text>

          <View style={styles.row}>
            <TextInput
              label="Sphere"
              value={sphereOS}
              onChangeText={setSphereOS}
              mode="outlined"
              keyboardType="numeric"
              style={[styles.input, { flex: 1, marginRight: 8 }]}
              placeholder="-1.25"
            />
            <TextInput
              label="Cylinder"
              value={cylinderOS}
              onChangeText={setCylinderOS}
              mode="outlined"
              keyboardType="numeric"
              style={[styles.input, { flex: 1, marginLeft: 8 }]}
              placeholder="-0.50"
            />
          </View>

          <View style={styles.row}>
            <TextInput
              label="Axis"
              value={axisOS}
              onChangeText={setAxisOS}
              mode="outlined"
              keyboardType="numeric"
              style={[styles.input, { flex: 1, marginRight: 8 }]}
              placeholder="180"
            />
            <TextInput
              label="Add (optional)"
              value={addOS}
              onChangeText={setAddOS}
              mode="outlined"
              keyboardType="numeric"
              style={[styles.input, { flex: 1, marginLeft: 8 }]}
              placeholder="+2.00"
            />
          </View>

          <TextInput
            label="Findings"
            value={findings}
            onChangeText={setFindings}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={styles.input}
          />

          <TextInput
            label="Recommendations"
            value={recommendations}
            onChangeText={setRecommendations}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={styles.input}
          />

          <View style={styles.checkboxSection}>
            <Button
              mode={hasNextExam ? 'contained' : 'outlined'}
              onPress={() => setHasNextExam(!hasNextExam)}
              style={styles.checkboxButton}
            >
              {hasNextExam ? 'Has Next Exam Date' : 'No Next Exam Scheduled'}
            </Button>
          </View>

          {hasNextExam && (
            <View style={styles.dateSection}>
              <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
                Next Exam Date
              </Text>
              <Button
                mode="outlined"
                icon="calendar"
                onPress={() => setShowNextExamPicker(true)}
                style={styles.dateButton}
              >
                {formatDate(nextExamDate)}
              </Button>
            </View>
          )}

          {showNextExamPicker && (
            <DateTimePicker
              value={nextExamDate}
              mode="date"
              onChange={(event, selectedDate) => {
                setShowNextExamPicker(false);
                if (selectedDate) {
                  setNextExamDate(selectedDate);
                }
              }}
            />
          )}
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
          Delete Eye Exam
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
  row: {
    flexDirection: 'row',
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
