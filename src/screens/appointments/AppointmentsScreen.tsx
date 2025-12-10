import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, FlatList, RefreshControl } from 'react-native';
import {
  Text,
  Card,
  FAB,
  useTheme,
  ActivityIndicator,
  List,
  Chip,
  SegmentedButtons,
  Divider,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';
import SortMenu, { SortOption } from '../../components/SortMenu';
import { cacheUtils, CACHE_KEYS } from '../../utils/cache';

type AppointmentStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled';

interface Appointment {
  id: string;
  user_id: string;
  provider_id: string;
  appointment_date: string; // TIMESTAMP WITH TIME ZONE
  appointment_type: string;
  status: AppointmentStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
  healthcare_providers?: {
    name: string;
    specialty: string;
    address: string;
  };
}

export default function AppointmentsScreen({ navigation }: MainStackScreenProps<'Appointments'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');
  const [sortBy, setSortBy] = useState('date');

  const sortOptions: SortOption[] = [
    { id: 'date', label: 'Date (Soonest)' },
    { id: 'provider', label: 'Provider Name' },
    { id: 'specialty', label: 'Specialty' },
  ];

  useEffect(() => {
    if (auth.user) {
      fetchAppointments();
    }
  }, [auth.user]);

  useEffect(() => {
    filterAndSortAppointments();
  }, [selectedTab, sortBy, appointments]);

  const fetchAppointments = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      // Try to load from cache first
      const cacheKey = `${CACHE_KEYS.APPOINTMENTS}_${auth.user.id}`;
      const cachedAppointments = await cacheUtils.get<Appointment[]>(cacheKey);
      if (cachedAppointments) {
        setAppointments(cachedAppointments);
        setLoading(false);
      }

      // Fetch from API with provider information
      const { data, error } = await supabase
        .from('appointments')
        .select(`
          *,
          healthcare_providers (
            name,
            specialty,
            address
          )
        `)
        .eq('user_id', auth.user.id)
        .order('appointment_date', { ascending: true });

      if (error) throw error;

      // Update state and cache
      setAppointments(data || []);
      await cacheUtils.set(cacheKey, data || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchAppointments();
    setRefreshing(false);
  };

  const filterAndSortAppointments = () => {
    let filtered = appointments.filter(apt => {
      if (selectedTab === 'upcoming') {
        return apt.status === 'scheduled' || apt.status === 'confirmed';
      }
      return apt.status === selectedTab;
    });

    // Sort appointments
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(a.appointment_date).getTime() - new Date(b.appointment_date).getTime();
        case 'provider':
          const providerA = a.healthcare_providers?.name || '';
          const providerB = b.healthcare_providers?.name || '';
          return providerA.localeCompare(providerB);
        case 'specialty':
          const specialtyA = a.healthcare_providers?.specialty || '';
          const specialtyB = b.healthcare_providers?.specialty || '';
          return specialtyA.localeCompare(specialtyB);
        default:
          return 0;
      }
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
      year: 'numeric',
    });
  };

  const formatTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHour = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, '0');
    return `${displayHour}:${displayMinutes} ${ampm}`;
  };

  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case 'scheduled':
      case 'confirmed':
        return theme.colors.primary;
      case 'completed':
        return '#10B981';
      case 'cancelled':
        return '#EF4444';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getStatusIcon = (status: AppointmentStatus) => {
    switch (status) {
      case 'scheduled':
        return 'calendar-clock';
      case 'confirmed':
        return 'calendar-check';
      case 'completed':
        return 'check-circle';
      case 'cancelled':
        return 'close-circle';
      default:
        return 'calendar';
    }
  };

  const isAppointmentSoon = (dateTimeString: string) => {
    const appointmentDateTime = new Date(dateTimeString);
    const now = new Date();
    const hoursDiff = (appointmentDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);
    return hoursDiff > 0 && hoursDiff <= 24;
  };

  const renderAppointment = ({ item }: { item: Appointment }) => {
    const isUpcoming = item.status === 'scheduled' || item.status === 'confirmed';
    const isSoon = isUpcoming && isAppointmentSoon(item.appointment_date);

    return (
      <Card
        style={[
          styles.appointmentCard,
          isSoon && { borderLeftWidth: 4, borderLeftColor: theme.colors.primary }
        ]}
        onPress={() => navigation.navigate('AppointmentDetails', { appointmentId: item.id })}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={`Appointment with ${item.healthcare_providers?.name || 'provider'}, ${item.healthcare_providers?.specialty || 'medical'}, on ${formatDate(item.appointment_date)} at ${formatTime(item.appointment_date)}`}
        accessibilityHint="Double tap to view appointment details"
      >
        <Card.Content>
          {isSoon && (
            <Chip
              icon="clock-alert"
              style={{ backgroundColor: '#F59E0B20', alignSelf: 'flex-start', marginBottom: 12 }}
              textStyle={{ color: '#F59E0B', fontWeight: '600', fontSize: 11 }}
            >
              Appointment Soon
            </Chip>
          )}

          <View style={styles.appointmentHeader}>
            <View style={{ flex: 1 }}>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {item.healthcare_providers?.name || 'Provider'}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.primary, marginTop: 2 }}>
                {item.healthcare_providers?.specialty || item.appointment_type}
              </Text>
            </View>
            <Chip
              icon={getStatusIcon(item.status)}
              style={{ backgroundColor: `${getStatusColor(item.status)}20` }}
              textStyle={{ color: getStatusColor(item.status), fontWeight: '600', fontSize: 11 }}
            >
              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
            </Chip>
          </View>

          <Divider style={{ marginVertical: 12 }} />

          <View style={styles.appointmentDetails}>
            <View style={styles.detailRow}>
              <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} />
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Date
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                  {formatDate(item.appointment_date)}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <List.Icon icon="clock-outline" color={theme.colors.onSurfaceVariant} />
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Time
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                  {formatTime(item.appointment_date)}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <List.Icon icon="map-marker" color={theme.colors.onSurfaceVariant} />
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Location
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                  {item.healthcare_providers?.address || 'Not specified'}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <List.Icon icon="clipboard-text" color={theme.colors.onSurfaceVariant} />
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Type
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                  {item.appointment_type}
                </Text>
              </View>
            </View>
          </View>
        </Card.Content>
      </Card>
    );
  };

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
      <View style={styles.tabsContainer}>
        <SegmentedButtons
          value={selectedTab}
          onValueChange={(value) => setSelectedTab(value as AppointmentStatus)}
          accessibilityLabel="Filter appointments by status"
          buttons={[
            {
              value: 'upcoming',
              label: 'Upcoming',
              icon: 'calendar-clock',
            },
            {
              value: 'completed',
              label: 'Completed',
              icon: 'check-circle',
            },
            {
              value: 'cancelled',
              label: 'Cancelled',
              icon: 'close-circle',
            },
          ]}
        />
      </View>

      <View style={styles.resultsHeader}>
        <Text variant="titleMedium" style={{ color: theme.colors.onBackground }}>
          {filteredAppointments.length} {filteredAppointments.length === 1 ? 'Appointment' : 'Appointments'}
        </Text>
        <SortMenu
          options={sortOptions}
          selectedId={sortBy}
          onSelect={setSortBy}
        />
      </View>

      <FlatList
        data={filteredAppointments}
        renderItem={renderAppointment}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="calendar-blank" color={theme.colors.onSurfaceVariant} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              No {selectedTab} appointments
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 4 }}>
              {selectedTab === 'upcoming'
                ? 'Book your first appointment to get started'
                : `You have no ${selectedTab} appointments`}
            </Text>
          </View>
        }
      />

      <FAB
        icon="plus"
        label="Book Appointment"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('BookAppointment')}
        accessibilityLabel="Book new appointment"
        accessibilityRole="button"
        accessibilityHint="Double tap to schedule a new appointment"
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
  tabsContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  resultsHeader: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  appointmentCard: {
    marginBottom: 12,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  appointmentDetails: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});
