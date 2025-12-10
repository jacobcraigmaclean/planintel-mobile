import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, useTheme, TextInput, Button, SegmentedButtons, List } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import type { HealthStackScreenProps } from '../../navigation/types';

type VitalType = 'blood_pressure' | 'heart_rate' | 'weight' | 'temperature' | 'blood_glucose' | 'oxygen_saturation';

export default function AddVitalScreen({ navigation }: HealthStackScreenProps<'AddVital'>) {
  const theme = useTheme();

  const [vitalType, setVitalType] = useState<VitalType>('blood_pressure');
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [value, setValue] = useState('');
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const vitalTypes = [
    { value: 'blood_pressure', label: 'Blood Pressure', icon: 'heart-pulse', unit: 'mmHg' },
    { value: 'heart_rate', label: 'Heart Rate', icon: 'heart', unit: 'bpm' },
    { value: 'weight', label: 'Weight', icon: 'weight', unit: 'lbs' },
    { value: 'temperature', label: 'Temperature', icon: 'thermometer', unit: '°F' },
    { value: 'blood_glucose', label: 'Blood Glucose', icon: 'water', unit: 'mg/dL' },
    { value: 'oxygen_saturation', label: 'O2 Saturation', icon: 'lungs', unit: '%' },
  ];

  const selectedVitalInfo = vitalTypes.find(v => v.value === vitalType);

  const handleSave = async () => {
    // Validation
    if (vitalType === 'blood_pressure') {
      if (!systolic || !diastolic) {
        Alert.alert('Validation Error', 'Please enter both systolic and diastolic values');
        return;
      }
    } else {
      if (!value) {
        Alert.alert('Validation Error', 'Please enter a value');
        return;
      }
    }

    // In production, save to Supabase
    // const { data, error } = await supabase.from('vitals').insert({...})

    Alert.alert(
      'Success',
      'Vital reading saved successfully',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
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
            Select Vital Type
          </Text>

          <View style={styles.vitalTypesGrid}>
            {vitalTypes.map((vital) => (
              <Card
                key={vital.value}
                style={[
                  styles.vitalTypeCard,
                  vitalType === vital.value && { borderColor: theme.colors.primary, borderWidth: 2 },
                ]}
                onPress={() => setVitalType(vital.value as VitalType)}
              >
                <Card.Content style={styles.vitalTypeContent}>
                  <List.Icon icon={vital.icon} color={vitalType === vital.value ? theme.colors.primary : theme.colors.onSurfaceVariant} />
                  <Text
                    variant="bodySmall"
                    style={{
                      color: vitalType === vital.value ? theme.colors.primary : theme.colors.onSurfaceVariant,
                      textAlign: 'center',
                      marginTop: 4,
                    }}
                  >
                    {vital.label}
                  </Text>
                </Card.Content>
              </Card>
            ))}
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold', marginBottom: 16 }}>
            Enter Reading
          </Text>

          {vitalType === 'blood_pressure' ? (
            <View style={styles.bloodPressureRow}>
              <View style={{ flex: 1 }}>
                <TextInput
                  label="Systolic"
                  value={systolic}
                  onChangeText={setSystolic}
                  keyboardType="numeric"
                  mode="outlined"
                  right={<TextInput.Affix text="mmHg" />}
                />
              </View>
              <Text variant="headlineMedium" style={{ color: theme.colors.onSurface, marginHorizontal: 8, marginTop: 12 }}>
                /
              </Text>
              <View style={{ flex: 1 }}>
                <TextInput
                  label="Diastolic"
                  value={diastolic}
                  onChangeText={setDiastolic}
                  keyboardType="numeric"
                  mode="outlined"
                  right={<TextInput.Affix text="mmHg" />}
                />
              </View>
            </View>
          ) : (
            <TextInput
              label={selectedVitalInfo?.label}
              value={value}
              onChangeText={setValue}
              keyboardType="numeric"
              mode="outlined"
              right={<TextInput.Affix text={selectedVitalInfo?.unit || ''} />}
            />
          )}

          <View style={styles.dateSection}>
            <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
              Date & Time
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
              mode="datetime"
              is24Hour={false}
              onChange={(event, selectedDate) => {
                setShowDatePicker(false);
                if (selectedDate) {
                  setDate(selectedDate);
                }
              }}
            />
          )}

          <TextInput
            label="Notes (optional)"
            value={notes}
            onChangeText={setNotes}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={styles.notesInput}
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
          Save Reading
        </Button>
      </View>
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
  vitalTypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  vitalTypeCard: {
    width: '30%',
    minHeight: 100,
  },
  vitalTypeContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  bloodPressureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateSection: {
    marginTop: 16,
  },
  dateButton: {
    justifyContent: 'flex-start',
  },
  notesInput: {
    marginTop: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
