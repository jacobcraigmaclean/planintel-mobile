import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert, Linking } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  ActivityIndicator,
  List,
  Chip,
  Divider,
  Button,
  Menu,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import type { MainStackScreenProps } from '../../navigation/types';

interface Appointment {
  id: string;
  user_id: string;
  provider_id: string;
  provider_name: string;
  provider_specialty: string;
  provider_phone: string;
  provider_address: string;
  appointment_date: string;
  appointment_time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  reason: string;
  notes: string | null;
  location: string;
  created_at: string;
  updated_at: string;
}

export default function AppointmentDetailsScreen({ route, navigation }: MainStackScreenProps<'AppointmentDetails'>) {
  const theme = useTheme();
  const { appointmentId } = route.params;
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(true);
  const [menuVisible, setMenuVisible] = useState(false);

  useEffect(() => {
    fetchAppointmentDetails();
  }, [appointmentId]);

  const fetchAppointmentDetails = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .eq('id', appointmentId)
        .single();

      if (error) throw error;
      setAppointment(data);
    } catch (error) {
      console.error('Error fetching appointment details:', error);
    } finally {
      setLoading(false);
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
          onPress: async () => {
            try {
              const { error } = await supabase
                .from('appointments')
                .update({
                  status: 'cancelled',
                  updated_at: new Date().toISOString(),
                })
                .eq('id', appointmentId);

              if (error) throw error;

              Alert.alert('Success', 'Appointment cancelled successfully');
              navigation.goBack();
            } catch (error) {
              console.error('Error cancelling appointment:', error);
              Alert.alert('Error', 'Failed to cancel appointment. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleCallProvider = () => {
    if (appointment?.provider_phone) {
      Linking.openURL(`tel:${appointment.provider_phone}`);
    }
  };

  const handleGetDirections = () => {
    if (appointment?.provider_address) {
      const encodedAddress = encodeURIComponent(appointment.provider_address);
      Linking.openURL(`https://maps.apple.com/?address=${encodedAddress}`);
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

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return theme.colors.primary;
      case 'completed':
        return '#10B981';
      case 'cancelled':
        return '#EF4444';
      default:
        return theme.colors.onSurfaceVariant;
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
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground }}>
          Appointment not found
        </Text>
      </View>
    );
  }

  const statusColor = getStatusColor(appointment.status);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Header Card */}
      <Card style={styles.headerCard}>
        <Card.Content>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
                Provider
              </Text>
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                {appointment.provider_name}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.primary, marginTop: 4 }}>
                {appointment.provider_specialty}
              </Text>
            </View>
            <Chip
              style={{ backgroundColor: `${statusColor}20` }}
              textStyle={{ color: statusColor, fontWeight: '600' }}
            >
              {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
            </Chip>
          </View>
        </Card.Content>
      </Card>

      {/* Date & Time */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Appointment Time
          </Text>

          <View style={styles.infoRow}>
            <List.Icon icon="calendar" color={theme.colors.primary} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Date
              </Text>
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {formatDate(appointment.appointment_date)}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="clock-outline" color={theme.colors.primary} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Time
              </Text>
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {formatTime(appointment.appointment_time)}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Location */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Location
          </Text>

          <View style={styles.infoRow}>
            <List.Icon icon="map-marker" color={theme.colors.onSurfaceVariant} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                {appointment.location}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {appointment.provider_address}
              </Text>
            </View>
          </View>

          <Button
            mode="outlined"
            icon="map"
            onPress={handleGetDirections}
            style={{ marginTop: 12 }}
          >
            Get Directions
          </Button>
        </Card.Content>
      </Card>

      {/* Appointment Details */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Appointment Details
          </Text>

          <View style={styles.infoRow}>
            <List.Icon icon="clipboard-text" color={theme.colors.onSurfaceVariant} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Reason for Visit
              </Text>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                {appointment.reason}
              </Text>
            </View>
          </View>

          {appointment.notes && (
            <>
              <Divider style={{ marginVertical: 12 }} />
              <View style={styles.infoRow}>
                <List.Icon icon="note-text" color={theme.colors.onSurfaceVariant} />
                <View style={{ flex: 1 }}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Additional Notes
                  </Text>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, marginTop: 4 }}>
                    {appointment.notes}
                  </Text>
                </View>
              </View>
            </>
          )}
        </Card.Content>
      </Card>

      {/* Contact Provider */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Contact Provider
          </Text>

          <View style={styles.infoRow}>
            <List.Icon icon="phone" color={theme.colors.onSurfaceVariant} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Phone Number
              </Text>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                {appointment.provider_phone}
              </Text>
            </View>
          </View>

          <Button
            mode="outlined"
            icon="phone"
            onPress={handleCallProvider}
            style={{ marginTop: 12 }}
          >
            Call Provider
          </Button>
        </Card.Content>
      </Card>

      {/* Actions */}
      {appointment.status === 'upcoming' && (
        <View style={styles.actionsContainer}>
          <Button
            mode="outlined"
            icon="pencil"
            onPress={() => navigation.navigate('BookAppointment', { appointmentId: appointment.id })}
            style={styles.actionButton}
            contentStyle={styles.buttonContent}
          >
            Reschedule
          </Button>

          <Button
            mode="outlined"
            icon="close"
            onPress={handleCancelAppointment}
            style={[styles.actionButton, { borderColor: '#EF4444' }]}
            textColor="#EF4444"
            contentStyle={styles.buttonContent}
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
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCard: {
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  actionsContainer: {
    gap: 12,
    marginTop: 8,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
