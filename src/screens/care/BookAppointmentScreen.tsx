import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, Button, TextInput, SegmentedButtons, List } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { CareStackScreenProps } from '../../navigation/types';

interface Provider {
  id: string;
  name: string;
  specialty: string;
}

interface TimeSlot {
  time: string;
  available: boolean;
}

export default function BookAppointmentScreen({ navigation, route }: CareStackScreenProps<'BookAppointment'>) {
  const { appointmentId } = route.params;
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(false);
  const [appointmentType, setAppointmentType] = useState<'in_person' | 'telehealth' | 'video'>('in_person');
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');
  const [availableTimeSlots, setAvailableTimeSlots] = useState<TimeSlot[]>([]);

  useEffect(() => {
    if (selectedDate) {
      loadTimeSlots();
    }
  }, [selectedDate, selectedProvider]);

  const loadTimeSlots = () => {
    // Mock time slots - in real app, would fetch from API
    const mockSlots: TimeSlot[] = [
      { time: '8:00 AM', available: true },
      { time: '8:30 AM', available: false },
      { time: '9:00 AM', available: true },
      { time: '9:30 AM', available: true },
      { time: '10:00 AM', available: false },
      { time: '10:30 AM', available: true },
      { time: '11:00 AM', available: true },
      { time: '11:30 AM', available: true },
      { time: '1:00 PM', available: true },
      { time: '1:30 PM', available: false },
      { time: '2:00 PM', available: true },
      { time: '2:30 PM', available: true },
      { time: '3:00 PM', available: true },
      { time: '3:30 PM', available: false },
      { time: '4:00 PM', available: true },
      { time: '4:30 PM', available: true },
    ];
    setAvailableTimeSlots(mockSlots);
  };

  const handleSelectProvider = () => {
    navigation.navigate('ProviderSearch');
  };

  const handleBookAppointment = () => {
    if (!selectedProvider) {
      Alert.alert('Provider Required', 'Please select a provider for your appointment.');
      return;
    }
    if (!selectedDate) {
      Alert.alert('Date Required', 'Please select a date for your appointment.');
      return;
    }
    if (!selectedTime) {
      Alert.alert('Time Required', 'Please select a time for your appointment.');
      return;
    }
    if (!reason.trim()) {
      Alert.alert('Reason Required', 'Please provide a reason for your visit.');
      return;
    }

    Alert.alert(
      'Confirm Appointment',
      `Book appointment with ${selectedProvider.name} on ${selectedDate} at ${selectedTime}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Book',
          onPress: () => {
            Alert.alert('Success', 'Your appointment has been booked!', [
              { text: 'OK', onPress: () => navigation.navigate('Appointments') },
            ]);
          },
        },
      ]
    );
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    return maxDate.toISOString().split('T')[0];
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Appointment Type */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Appointment Type
          </Text>
          <SegmentedButtons
            value={appointmentType}
            onValueChange={(value) => setAppointmentType(value as 'in_person' | 'telehealth' | 'video')}
            buttons={[
              {
                value: 'in_person',
                label: 'In-Person',
                icon: 'hospital-building',
              },
              {
                value: 'telehealth',
                label: 'Phone',
                icon: 'phone',
              },
              {
                value: 'video',
                label: 'Video',
                icon: 'video',
              },
            ]}
          />
        </Card.Content>
      </Card>

      {/* Select Provider */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Select Provider
          </Text>
          {selectedProvider ? (
            <View style={styles.providerCard}>
              <View style={{ flex: 1 }}>
                <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {selectedProvider.name}
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  {selectedProvider.specialty}
                </Text>
              </View>
              <Button mode="text" onPress={handleSelectProvider}>
                Change
              </Button>
            </View>
          ) : (
            <Button
              mode="outlined"
              icon="magnify"
              onPress={handleSelectProvider}
              contentStyle={styles.buttonContent}
            >
              Search for Provider
            </Button>
          )}
        </Card.Content>
      </Card>

      {/* Date Selection */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Select Date
          </Text>
          <TextInput
            mode="outlined"
            label="Appointment Date"
            value={selectedDate}
            onChangeText={setSelectedDate}
            placeholder="YYYY-MM-DD"
            right={<TextInput.Icon icon="calendar" />}
          />
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
            Enter date in format: YYYY-MM-DD (e.g., 2025-01-15)
          </Text>
        </Card.Content>
      </Card>

      {/* Time Selection */}
      {selectedDate && availableTimeSlots.length > 0 && (
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
              Select Time
            </Text>
            <View style={styles.timeSlotsGrid}>
              {availableTimeSlots.map((slot) => (
                <Button
                  key={slot.time}
                  mode={selectedTime === slot.time ? 'contained' : 'outlined'}
                  disabled={!slot.available}
                  onPress={() => setSelectedTime(slot.time)}
                  style={styles.timeSlotButton}
                  contentStyle={{ paddingVertical: 4 }}
                >
                  {slot.time}
                </Button>
              ))}
            </View>
          </Card.Content>
        </Card>
      )}

      {/* Reason for Visit */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Reason for Visit
          </Text>
          <TextInput
            mode="outlined"
            label="Reason"
            value={reason}
            onChangeText={setReason}
            placeholder="e.g., Annual checkup, Follow-up visit"
            multiline
            numberOfLines={3}
          />
        </Card.Content>
      </Card>

      {/* Additional Notes */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Additional Notes (Optional)
          </Text>
          <TextInput
            mode="outlined"
            label="Notes"
            value={notes}
            onChangeText={setNotes}
            placeholder="Any additional information for your provider"
            multiline
            numberOfLines={4}
          />
        </Card.Content>
      </Card>

      {/* Book Button */}
      <Button
        mode="contained"
        icon="calendar-check"
        onPress={handleBookAppointment}
        loading={loading}
        disabled={loading}
        style={styles.bookButton}
        contentStyle={styles.buttonContent}
      >
        Book Appointment
      </Button>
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
    paddingBottom: 32,
  },
  card: {
    marginBottom: 16,
  },
  providerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  timeSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeSlotButton: {
    width: '30%',
    marginBottom: 8,
  },
  bookButton: {
    marginTop: 8,
    marginBottom: 16,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
