import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert, Platform } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  Button,
  TextInput,
  List,
  Divider,
  ActivityIndicator,
  Searchbar,
  RadioButton,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';
import DateTimePicker from '@react-native-community/datetimepicker';
import { notificationService } from '../../utils/notifications';
import { calendarService } from '../../utils/calendar';

interface Provider {
  id: string;
  name: string;
  specialty: string;
  address: string;
  phone: string;
}

interface TimeSlot {
  time: string;
  available: boolean;
}

export default function BookAppointmentScreen({ route, navigation }: MainStackScreenProps<'BookAppointment'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [step, setStep] = useState(1);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [filteredProviders, setFilteredProviders] = useState<Provider[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const timeSlots: TimeSlot[] = [
    { time: '09:00', available: true },
    { time: '09:30', available: true },
    { time: '10:00', available: false },
    { time: '10:30', available: true },
    { time: '11:00', available: true },
    { time: '11:30', available: false },
    { time: '13:00', available: true },
    { time: '13:30', available: true },
    { time: '14:00', available: true },
    { time: '14:30', available: false },
    { time: '15:00', available: true },
    { time: '15:30', available: true },
    { time: '16:00', available: true },
    { time: '16:30', available: true },
  ];

  useEffect(() => {
    fetchProviders();
  }, []);

  useEffect(() => {
    filterProviders();
  }, [searchQuery, providers]);

  const fetchProviders = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('healthcare_providers')
        .select('id, name, specialty, address, phone')
        .eq('accepts_new_patients', true)
        .order('name');

      if (error) throw error;
      setProviders(data || []);
      setFilteredProviders(data || []);
    } catch (error) {
      console.error('Error fetching providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProviders = () => {
    if (!searchQuery) {
      setFilteredProviders(providers);
      return;
    }

    const filtered = providers.filter(
      provider =>
        provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProviders(filtered);
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const handleDateChange = (event: any, date?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (date) {
      setSelectedDate(date);
    }
  };

  const handleBookAppointment = async () => {
    if (!selectedProvider || !selectedDate || !selectedTime || !reason.trim()) {
      Alert.alert('Missing Information', 'Please fill in all required fields');
      return;
    }

    if (!auth.user?.id) {
      Alert.alert('Error', 'You must be logged in to book an appointment');
      return;
    }

    try {
      setLoading(true);

      // Combine date and time into a single timestamp
      const [hours, minutes] = selectedTime.split(':');
      const appointmentDateTime = new Date(selectedDate);
      appointmentDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

      const appointmentData = {
        user_id: auth.user.id,
        provider_id: selectedProvider.id,
        appointment_date: appointmentDateTime.toISOString(),
        appointment_type: reason.trim(),
        status: 'scheduled',
        notes: notes.trim() || null,
      };

      const { data, error } = await supabase
        .from('appointments')
        .insert([appointmentData])
        .select()
        .single();

      if (error) throw error;

      // Schedule appointment reminders (24 hours and 1 hour before)
      if (data) {
        await notificationService.scheduleAppointmentReminders(
          data.id,
          selectedProvider.name,
          appointmentDateTime,
          [1440, 60] // 24 hours and 1 hour before
        );

        // Add to device calendar
        await calendarService.addAppointmentToCalendar(
          selectedProvider.name,
          selectedProvider.specialty,
          appointmentDateTime,
          60, // 60 minutes duration
          selectedProvider.address,
          `${reason}\n\n${notes}`.trim()
        );
      }

      Alert.alert(
        'Success',
        'Appointment booked successfully! Reminders have been set.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      console.error('Error booking appointment:', error);
      Alert.alert('Error', 'Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      <View style={styles.stepItem}>
        <View style={[styles.stepCircle, step >= 1 && { backgroundColor: theme.colors.primary }]}>
          <Text variant="labelSmall" style={{ color: '#fff', fontWeight: 'bold' }}>1</Text>
        </View>
        <Text variant="bodySmall" style={{ color: step >= 1 ? theme.colors.primary : theme.colors.onSurfaceVariant, marginTop: 4 }}>
          Provider
        </Text>
      </View>
      <View style={[styles.stepLine, step >= 2 && { backgroundColor: theme.colors.primary }]} />
      <View style={styles.stepItem}>
        <View style={[styles.stepCircle, step >= 2 && { backgroundColor: theme.colors.primary }]}>
          <Text variant="labelSmall" style={{ color: '#fff', fontWeight: 'bold' }}>2</Text>
        </View>
        <Text variant="bodySmall" style={{ color: step >= 2 ? theme.colors.primary : theme.colors.onSurfaceVariant, marginTop: 4 }}>
          Date & Time
        </Text>
      </View>
      <View style={[styles.stepLine, step >= 3 && { backgroundColor: theme.colors.primary }]} />
      <View style={styles.stepItem}>
        <View style={[styles.stepCircle, step >= 3 && { backgroundColor: theme.colors.primary }]}>
          <Text variant="labelSmall" style={{ color: '#fff', fontWeight: 'bold' }}>3</Text>
        </View>
        <Text variant="bodySmall" style={{ color: step >= 3 ? theme.colors.primary : theme.colors.onSurfaceVariant, marginTop: 4 }}>
          Details
        </Text>
      </View>
    </View>
  );

  const renderStep1 = () => (
    <View>
      <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold', marginBottom: 16 }}>
        Select Provider
      </Text>

      <Searchbar
        placeholder="Search providers by name or specialty"
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={{ marginBottom: 16 }}
      />

      {loading ? (
        <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 32 }} />
      ) : (
        <ScrollView style={styles.providersList}>
          {filteredProviders.map((provider) => (
            <Card
              key={provider.id}
              style={[
                styles.providerCard,
                selectedProvider?.id === provider.id && { borderColor: theme.colors.primary, borderWidth: 2 }
              ]}
              onPress={() => setSelectedProvider(provider)}
            >
              <Card.Content>
                <View style={styles.providerHeader}>
                  <View style={{ flex: 1 }}>
                    <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      {provider.name}
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.primary, marginTop: 2 }}>
                      {provider.specialty}
                    </Text>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                      {provider.address}
                    </Text>
                  </View>
                  <RadioButton
                    value={provider.id}
                    status={selectedProvider?.id === provider.id ? 'checked' : 'unchecked'}
                    onPress={() => setSelectedProvider(provider)}
                    color={theme.colors.primary}
                  />
                </View>
              </Card.Content>
            </Card>
          ))}
        </ScrollView>
      )}

      <Button
        mode="contained"
        onPress={() => setStep(2)}
        disabled={!selectedProvider}
        style={styles.nextButton}
        contentStyle={styles.buttonContent}
      >
        Next: Choose Date & Time
      </Button>
    </View>
  );

  const renderStep2 = () => (
    <View>
      <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold', marginBottom: 16 }}>
        Select Date & Time
      </Text>

      <Card style={{ marginBottom: 16 }}>
        <Card.Content>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Select Date
          </Text>
          <Button
            mode="outlined"
            icon="calendar"
            onPress={() => setShowDatePicker(true)}
            style={{ marginBottom: 8 }}
          >
            {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </Button>

          {showDatePicker && (
            <DateTimePicker
              value={selectedDate}
              mode="date"
              display="default"
              minimumDate={new Date()}
              onChange={handleDateChange}
            />
          )}
        </Card.Content>
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <Card.Content>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Available Time Slots
          </Text>

          <View style={styles.timeSlotsGrid}>
            {timeSlots.map((slot) => (
              <Button
                key={slot.time}
                mode={selectedTime === slot.time ? 'contained' : 'outlined'}
                disabled={!slot.available}
                onPress={() => setSelectedTime(slot.time)}
                style={styles.timeSlot}
                contentStyle={styles.timeSlotContent}
              >
                {formatTime(slot.time)}
              </Button>
            ))}
          </View>
        </Card.Content>
      </Card>

      <View style={styles.buttonRow}>
        <Button
          mode="outlined"
          onPress={() => setStep(1)}
          style={[styles.actionButton, { flex: 1 }]}
          contentStyle={styles.buttonContent}
        >
          Back
        </Button>
        <Button
          mode="contained"
          onPress={() => setStep(3)}
          disabled={!selectedTime}
          style={[styles.actionButton, { flex: 1 }]}
          contentStyle={styles.buttonContent}
        >
          Next: Add Details
        </Button>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View>
      <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold', marginBottom: 16 }}>
        Appointment Details
      </Text>

      <Card style={{ marginBottom: 16 }}>
        <Card.Content>
          <TextInput
            label="Reason for Visit *"
            value={reason}
            onChangeText={setReason}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={{ marginBottom: 16 }}
            placeholder="e.g., Annual checkup, Follow-up appointment"
          />

          <TextInput
            label="Additional Notes (Optional)"
            value={notes}
            onChangeText={setNotes}
            mode="outlined"
            multiline
            numberOfLines={4}
            placeholder="Any additional information you'd like to share..."
          />
        </Card.Content>
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <Card.Content>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, marginBottom: 12, fontWeight: '600' }}>
            Appointment Summary
          </Text>

          <View style={styles.summaryRow}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Provider</Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
              {selectedProvider?.name}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Date</Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
              {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Time</Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
              {formatTime(selectedTime)}
            </Text>
          </View>
        </Card.Content>
      </Card>

      <View style={styles.buttonRow}>
        <Button
          mode="outlined"
          onPress={() => setStep(2)}
          style={[styles.actionButton, { flex: 1 }]}
          contentStyle={styles.buttonContent}
        >
          Back
        </Button>
        <Button
          mode="contained"
          onPress={handleBookAppointment}
          disabled={!reason.trim() || loading}
          loading={loading}
          style={[styles.actionButton, { flex: 1 }]}
          contentStyle={styles.buttonContent}
        >
          Book Appointment
        </Button>
      </View>
    </View>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {renderStepIndicator()}
      <Divider style={{ marginVertical: 24 }} />
      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepItem: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLine: {
    width: 60,
    height: 2,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 8,
  },
  providersList: {
    maxHeight: 400,
    marginBottom: 16,
  },
  providerCard: {
    marginBottom: 12,
  },
  providerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeSlot: {
    width: '31%',
  },
  timeSlotContent: {
    paddingVertical: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
  },
  nextButton: {
    marginTop: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
});
