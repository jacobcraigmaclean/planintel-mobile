import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, Button, Divider } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { CareStackScreenProps } from '../../navigation/types';

interface Appointment {
  id: string;
  type: 'in_person' | 'telehealth' | 'video';
  status: 'upcoming' | 'completed' | 'cancelled';
  date: string;
  time: string;
  provider_name: string;
  provider_specialty: string;
  provider_phone: string;
  facility: string;
  facility_address: string;
  reason: string;
  notes?: string;
  confirmation_number?: string;
  preparation_instructions?: string;
  parking_info?: string;
  video_link?: string;
}

export default function AppointmentDetailsScreen({ navigation, route }: CareStackScreenProps<'AppointmentDetails'>) {
  const { appointmentId } = route.params;
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [appointment, setAppointment] = useState<Appointment | null>(null);

  useEffect(() => {
    if (auth.user) {
      fetchAppointment();
    }
  }, [auth.user, appointmentId]);

  const fetchAppointment = async () => {
    try {
      setLoading(true);

      // Mock data for now - in real app, would fetch from Supabase
      const mockAppointments: Record<string, Appointment> = {
        '1': {
          id: '1',
          type: 'in_person',
          status: 'upcoming',
          date: '2025-01-15',
          time: '10:00 AM',
          provider_name: 'Dr. Sarah Johnson',
          provider_specialty: 'Primary Care Physician',
          provider_phone: '(555) 123-4567',
          facility: 'Main Street Medical Center',
          facility_address: '123 Main St, Los Angeles, CA 90001',
          reason: 'Annual Physical Examination',
          confirmation_number: 'CONF-12345',
          preparation_instructions: 'Please fast for 8 hours before your appointment. Bring a list of current medications.',
          parking_info: 'Free parking available in the garage behind the building.',
        },
        '2': {
          id: '2',
          type: 'telehealth',
          status: 'upcoming',
          date: '2025-01-10',
          time: '2:30 PM',
          provider_name: 'Dr. Emily Rodriguez',
          provider_specialty: 'Dermatologist',
          provider_phone: '(555) 234-5678',
          facility: 'Virtual Visit',
          facility_address: 'Online',
          reason: 'Follow-up: Skin Condition',
          notes: 'Join via app 5 minutes before appointment',
          video_link: 'https://meet.example.com/dr-rodriguez-567890',
          preparation_instructions: 'Have photos of the affected area ready to share.',
        },
        '3': {
          id: '3',
          type: 'in_person',
          status: 'upcoming',
          date: '2025-01-20',
          time: '9:15 AM',
          provider_name: 'Dr. Jennifer Martinez',
          provider_specialty: 'Dentist',
          provider_phone: '(555) 345-6789',
          facility: 'Bright Smile Dental',
          facility_address: '456 Oak Ave, Los Angeles, CA 90002',
          reason: 'Dental Cleaning',
          confirmation_number: 'CONF-12346',
          parking_info: 'Street parking available. Arrive 10 minutes early to complete paperwork.',
        },
        '4': {
          id: '4',
          type: 'video',
          status: 'upcoming',
          date: '2025-01-12',
          time: '11:00 AM',
          provider_name: 'Dr. Michael Chen',
          provider_specialty: 'Cardiologist',
          provider_phone: '(555) 456-7890',
          facility: 'Virtual Consultation',
          facility_address: 'Online',
          reason: 'Cardiology Consultation',
          video_link: 'https://meet.example.com/dr-chen-123456',
          preparation_instructions: 'Have your blood pressure readings from the past week ready.',
        },
      };

      const fetchedAppointment = mockAppointments[appointmentId];
      if (fetchedAppointment) {
        setAppointment(fetchedAppointment);
      }
    } catch (error) {
      console.error('Error fetching appointment:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'in_person':
        return theme.colors.primary;
      case 'telehealth':
        return '#8B5CF6';
      case 'video':
        return '#10B981';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'in_person':
        return 'hospital-building';
      case 'telehealth':
        return 'phone';
      case 'video':
        return 'video';
      default:
        return 'calendar';
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case 'in_person':
        return 'In-Person Visit';
      case 'telehealth':
        return 'Telehealth';
      case 'video':
        return 'Video Visit';
      default:
        return type;
    }
  };

  const handleCancelAppointment = () => {
    Alert.alert(
      'Cancel Appointment',
      'Are you sure you want to cancel this appointment?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Success', 'Your appointment has been cancelled.', [
              { text: 'OK', onPress: () => navigation.goBack() },
            ]);
          },
        },
      ]
    );
  };

  const handleReschedule = () => {
    navigation.navigate('BookAppointment', { appointmentId: appointment?.id });
  };

  const handleJoinVideo = () => {
    if (appointment?.video_link) {
      Alert.alert('Join Video Call', `Opening video link:\n${appointment.video_link}`);
    }
  };

  const handleDirections = () => {
    if (appointment?.facility_address) {
      Alert.alert('Directions', `Opening maps to:\n${appointment.facility_address}`);
    }
  };

  const handleCallProvider = () => {
    if (appointment?.provider_phone) {
      Alert.alert('Call Provider', `Calling ${appointment.provider_phone}`);
    }
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading appointment details...
        </Text>
      </View>
    );
  }

  if (!appointment) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <List.Icon icon="calendar-alert" color={theme.colors.onSurfaceVariant} size={64} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, marginTop: 16 }}>
          Appointment not found
        </Text>
      </View>
    );
  }

  const isUpcoming = appointment.status === 'upcoming';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Date & Time */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.headerSection}>
            <View style={{ flex: 1 }}>
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                {formatDate(appointment.date)}
              </Text>
              <Text variant="titleLarge" style={{ color: theme.colors.primary, fontWeight: '600', marginTop: 4 }}>
                {appointment.time}
              </Text>
            </View>
            <Chip
              style={{ backgroundColor: `${getTypeColor(appointment.type)}20` }}
              textStyle={{ color: getTypeColor(appointment.type), fontSize: 12, fontWeight: '600' }}
              icon={getTypeIcon(appointment.type)}
            >
              {getTypeName(appointment.type)}
            </Chip>
          </View>

          {appointment.confirmation_number && (
            <View style={styles.confirmationSection}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Confirmation Number
              </Text>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '600', marginTop: 4 }}>
                {appointment.confirmation_number}
              </Text>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Provider Information */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Provider Information
          </Text>

          <View style={styles.infoRow}>
            <List.Icon icon="doctor" color={theme.colors.primary} style={styles.infoIcon} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {appointment.provider_name}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                {appointment.provider_specialty}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="phone" color={theme.colors.primary} style={styles.infoIcon} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                {appointment.provider_phone}
              </Text>
            </View>
            <Button mode="text" onPress={handleCallProvider}>
              Call
            </Button>
          </View>
        </Card.Content>
      </Card>

      {/* Location/Facility */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            {appointment.type === 'in_person' ? 'Location' : 'Visit Type'}
          </Text>

          <View style={styles.infoRow}>
            <List.Icon icon="hospital-building" color={theme.colors.primary} style={styles.infoIcon} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {appointment.facility}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                {appointment.facility_address}
              </Text>
            </View>
            {appointment.type === 'in_person' && (
              <Button mode="text" onPress={handleDirections}>
                Directions
              </Button>
            )}
          </View>

          {appointment.parking_info && (
            <View style={styles.noteBox}>
              <List.Icon icon="parking" color={theme.colors.onSurfaceVariant} style={{ margin: 0, marginRight: 8 }} />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
                {appointment.parking_info}
              </Text>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Appointment Reason */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
            Reason for Visit
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
            {appointment.reason}
          </Text>
        </Card.Content>
      </Card>

      {/* Preparation Instructions */}
      {appointment.preparation_instructions && (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.headerRow}>
              <List.Icon icon="clipboard-list" color={theme.colors.primary} />
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', flex: 1 }}>
                Preparation Instructions
              </Text>
            </View>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, marginTop: 8 }}>
              {appointment.preparation_instructions}
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Notes */}
      {appointment.notes && (
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
              Notes
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, fontStyle: 'italic' }}>
              {appointment.notes}
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Action Buttons */}
      {isUpcoming && (
        <View style={styles.actionsContainer}>
          {(appointment.type === 'telehealth' || appointment.type === 'video') && appointment.video_link && (
            <Button
              mode="contained"
              icon="video"
              onPress={handleJoinVideo}
              style={styles.actionButton}
              contentStyle={styles.buttonContent}
            >
              Join Video Call
            </Button>
          )}

          <Button
            mode="outlined"
            icon="calendar-edit"
            onPress={handleReschedule}
            style={styles.actionButton}
            contentStyle={styles.buttonContent}
          >
            Reschedule
          </Button>

          <Button
            mode="text"
            icon="cancel"
            onPress={handleCancelAppointment}
            style={styles.actionButton}
            contentStyle={styles.buttonContent}
            textColor="#EF4444"
          >
            Cancel Appointment
          </Button>
        </View>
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
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    marginBottom: 16,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  confirmationSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoIcon: {
    margin: 0,
    marginRight: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  noteBox: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  actionsContainer: {
    marginTop: 8,
  },
  actionButton: {
    marginBottom: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
