import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, ScrollView } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, FAB, Searchbar, SegmentedButtons } from 'react-native-paper';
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
  facility: string;
  reason: string;
  notes?: string;
  confirmation_number?: string;
}

export default function AppointmentsScreen({ navigation }: CareStackScreenProps<'Appointments'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('upcoming');

  useEffect(() => {
    if (auth.user) {
      fetchAppointments();
    }
  }, [auth.user]);

  useEffect(() => {
    filterAppointments();
  }, [searchQuery, filterStatus, appointments]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);

      // Mock data for now
      const mockAppointments: Appointment[] = [
        {
          id: '1',
          type: 'in_person',
          status: 'upcoming',
          date: '2025-01-15',
          time: '10:00 AM',
          provider_name: 'Dr. Sarah Johnson',
          provider_specialty: 'Primary Care Physician',
          facility: 'Main Street Medical Center',
          reason: 'Annual Physical Examination',
          confirmation_number: 'CONF-12345',
        },
        {
          id: '2',
          type: 'telehealth',
          status: 'upcoming',
          date: '2025-01-10',
          time: '2:30 PM',
          provider_name: 'Dr. Emily Rodriguez',
          provider_specialty: 'Dermatologist',
          facility: 'Virtual Visit',
          reason: 'Follow-up: Skin Condition',
          notes: 'Join via app 5 minutes before appointment',
        },
        {
          id: '3',
          type: 'in_person',
          status: 'upcoming',
          date: '2025-01-20',
          time: '9:15 AM',
          provider_name: 'Dr. Jennifer Martinez',
          provider_specialty: 'Dentist',
          facility: 'Bright Smile Dental',
          reason: 'Dental Cleaning',
          confirmation_number: 'CONF-12346',
        },
        {
          id: '4',
          type: 'video',
          status: 'upcoming',
          date: '2025-01-12',
          time: '11:00 AM',
          provider_name: 'Dr. Michael Chen',
          provider_specialty: 'Cardiologist',
          facility: 'Virtual Consultation',
          reason: 'Cardiology Consultation',
        },
        {
          id: '5',
          type: 'in_person',
          status: 'completed',
          date: '2024-12-01',
          time: '3:00 PM',
          provider_name: 'Dr. Sarah Johnson',
          provider_specialty: 'Primary Care Physician',
          facility: 'Main Street Medical Center',
          reason: 'Flu Symptoms',
        },
        {
          id: '6',
          type: 'telehealth',
          status: 'completed',
          date: '2024-11-15',
          time: '10:30 AM',
          provider_name: 'Dr. Robert Williams',
          provider_specialty: 'Psychologist',
          facility: 'Virtual Visit',
          reason: 'Therapy Session',
        },
        {
          id: '7',
          type: 'in_person',
          status: 'cancelled',
          date: '2024-12-10',
          time: '2:00 PM',
          provider_name: 'Dr. Emily Rodriguez',
          provider_specialty: 'Dermatologist',
          facility: 'Skin Care Clinic',
          reason: 'Consultation',
          notes: 'Cancelled due to provider unavailability',
        },
      ];

      setAppointments(mockAppointments);
      setFilteredAppointments(mockAppointments.filter(apt => apt.status === 'upcoming'));
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAppointments = () => {
    let filtered = appointments.filter(apt => apt.status === filterStatus);

    if (searchQuery) {
      filtered = filtered.filter(
        (apt) =>
          apt.provider_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          apt.provider_specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
          apt.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
          apt.facility.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort upcoming by date ascending, completed/cancelled by date descending
    filtered.sort((a, b) => {
      const dateA = new Date(`${a.date} ${a.time}`).getTime();
      const dateB = new Date(`${b.date} ${b.time}`).getTime();
      return filterStatus === 'upcoming' ? dateA - dateB : dateB - dateA;
    });

    setFilteredAppointments(filtered);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }

    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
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
        return 'In-Person';
      case 'telehealth':
        return 'Telehealth';
      case 'video':
        return 'Video Visit';
      default:
        return type;
    }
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

  const renderAppointment = ({ item }: { item: Appointment }) => (
    <Card
      style={styles.appointmentCard}
      onPress={() => navigation.navigate('AppointmentDetails', { appointmentId: item.id })}
    >
      <Card.Content>
        <View style={styles.appointmentHeader}>
          <View style={{ flex: 1 }}>
            <View style={styles.dateTimeRow}>
              <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} style={{ margin: 0, marginRight: 4 }} />
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {formatDate(item.date)}
              </Text>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurfaceVariant, marginLeft: 8 }}>
                • {item.time}
              </Text>
            </View>
          </View>
          <Chip
            style={{ backgroundColor: `${getTypeColor(item.type)}20` }}
            textStyle={{ color: getTypeColor(item.type), fontSize: 10, fontWeight: '600' }}
            icon={getTypeIcon(item.type)}
          >
            {getTypeName(item.type)}
          </Chip>
        </View>

        <View style={styles.providerSection}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
            {item.provider_name}
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
            {item.provider_specialty}
          </Text>
        </View>

        <View style={styles.detailsSection}>
          <View style={styles.detailRow}>
            <List.Icon icon="hospital-building" color={theme.colors.onSurfaceVariant} style={styles.detailIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
              {item.facility}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <List.Icon icon="clipboard-text" color={theme.colors.onSurfaceVariant} style={styles.detailIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
              {item.reason}
            </Text>
          </View>

          {item.confirmation_number && (
            <View style={styles.detailRow}>
              <List.Icon icon="check-circle" color={theme.colors.onSurfaceVariant} style={styles.detailIcon} />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
                Confirmation: {item.confirmation_number}
              </Text>
            </View>
          )}
        </View>

        {item.notes && (
          <View style={styles.notesSection}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, fontStyle: 'italic' }}>
              {item.notes}
            </Text>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading appointments...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search appointments..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />

        <SegmentedButtons
          value={filterStatus}
          onValueChange={setFilterStatus}
          buttons={[
            { value: 'upcoming', label: 'Upcoming' },
            { value: 'completed', label: 'Past' },
            { value: 'cancelled', label: 'Cancelled' },
          ]}
          style={styles.segmentedButtons}
        />
      </View>

      <FlatList
        data={filteredAppointments}
        renderItem={renderAppointment}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="calendar-blank" color={theme.colors.onSurfaceVariant} size={64} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 16 }}>
              No {filterStatus} appointments
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              {filterStatus === 'upcoming' ? 'Book an appointment to get started' : `No ${filterStatus} appointments found`}
            </Text>
          </View>
        }
      />

      <FAB
        icon="plus"
        label="Book Appointment"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('BookAppointment', {})}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  searchbar: {
    marginBottom: 12,
  },
  segmentedButtons: {
    marginBottom: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 80,
  },
  appointmentCard: {
    marginBottom: 12,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  dateTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  providerSection: {
    marginBottom: 12,
  },
  detailsSection: {
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  detailIcon: {
    margin: 0,
    marginRight: 4,
  },
  notesSection: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
