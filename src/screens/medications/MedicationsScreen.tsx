import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, ScrollView, RefreshControl } from 'react-native';
import {
  Text,
  Card,
  FAB,
  useTheme,
  ActivityIndicator,
  List,
  Chip,
  SegmentedButtons,
  Badge,
  Divider,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';
import SortMenu, { SortOption } from '../../components/SortMenu';
import { cacheUtils, CACHE_KEYS } from '../../utils/cache';

type MedicationStatus = 'active' | 'inactive' | 'all';

interface Medication {
  id: string;
  user_id: string;
  name: string;
  dosage: string;
  frequency: string;
  times_per_day: number;
  time_slots: string[];
  start_date: string;
  end_date: string | null;
  is_active: boolean;
  prescribing_doctor: string | null;
  pharmacy: string | null;
  refills_remaining: number | null;
  pills_remaining: number | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

interface DoseLog {
  medication_id: string;
  taken_at: string;
}

export default function MedicationsScreen({ navigation }: MainStackScreenProps<'Medications'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [medications, setMedications] = useState<Medication[]>([]);
  const [filteredMedications, setFilteredMedications] = useState<Medication[]>([]);
  const [doseLogs, setDoseLogs] = useState<DoseLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState<MedicationStatus>('active');
  const [sortBy, setSortBy] = useState('name');

  const sortOptions: SortOption[] = [
    { id: 'name', label: 'Name (A-Z)' },
    { id: 'refill', label: 'Needs Refill' },
    { id: 'frequency', label: 'Frequency' },
  ];

  useEffect(() => {
    if (auth.user) {
      fetchMedications();
      fetchTodaysDoseLogs();
    }
  }, [auth.user]);

  useEffect(() => {
    filterAndSortMedications();
  }, [selectedTab, sortBy, medications]);

  const fetchMedications = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      // Try to load from cache first
      const cacheKey = `${CACHE_KEYS.MEDICATIONS}_${auth.user.id}`;
      const cachedMedications = await cacheUtils.get<Medication[]>(cacheKey);
      if (cachedMedications) {
        setMedications(cachedMedications);
        setLoading(false);
      }

      // Fetch from API
      const { data, error } = await supabase
        .from('medications')
        .select('*')
        .eq('user_id', auth.user.id)
        .order('name', { ascending: true });

      if (error) throw error;

      // Update state and cache
      setMedications(data || []);
      await cacheUtils.set(cacheKey, data || []);
    } catch (error) {
      console.error('Error fetching medications:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTodaysDoseLogs = async () => {
    if (!auth.user?.id) return;

    try {
      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('medication_dose_logs')
        .select('medication_id, taken_at')
        .eq('user_id', auth.user.id)
        .gte('taken_at', `${today}T00:00:00`)
        .lte('taken_at', `${today}T23:59:59`);

      if (error) throw error;

      setDoseLogs(data || []);
    } catch (error) {
      console.error('Error fetching dose logs:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchMedications();
    await fetchTodaysDoseLogs();
    setRefreshing(false);
  };

  const filterAndSortMedications = () => {
    let filtered: Medication[];

    if (selectedTab === 'all') {
      filtered = [...medications];
    } else {
      const isActive = selectedTab === 'active';
      filtered = medications.filter(med => med.is_active === isActive);
    }

    // Sort medications
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'refill':
          const aNeedsRefill = needsRefill(a);
          const bNeedsRefill = needsRefill(b);
          if (aNeedsRefill && !bNeedsRefill) return -1;
          if (!aNeedsRefill && bNeedsRefill) return 1;
          return a.name.localeCompare(b.name);
        case 'frequency':
          return b.times_per_day - a.times_per_day;
        default:
          return 0;
      }
    });

    setFilteredMedications(filtered);
  };

  const handleMarkAsTaken = async (medication: Medication, timeSlot: string) => {
    if (!auth.user?.id) return;

    try {
      const now = new Date();
      const { error } = await supabase
        .from('medication_dose_logs')
        .insert({
          user_id: auth.user.id,
          medication_id: medication.id,
          medication_name: medication.name,
          dosage: medication.dosage,
          scheduled_time: timeSlot,
          taken_at: now.toISOString(),
        });

      if (error) throw error;

      // Refresh dose logs
      fetchTodaysDoseLogs();
    } catch (error) {
      console.error('Error logging dose:', error);
    }
  };

  const getDosesForMedication = (medicationId: string) => {
    return doseLogs.filter(log => log.medication_id === medicationId);
  };

  const formatTimeSlot = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const isTimeSlotTaken = (medicationId: string, timeSlot: string) => {
    return doseLogs.some(log =>
      log.medication_id === medicationId &&
      new Date(log.taken_at).getHours() === parseInt(timeSlot.split(':')[0])
    );
  };

  const needsRefill = (medication: Medication) => {
    if (!medication.pills_remaining) return false;
    const daysRemaining = medication.pills_remaining / medication.times_per_day;
    return daysRemaining <= 7;
  };

  const renderMedication = ({ item }: { item: Medication }) => {
    const takenDoses = getDosesForMedication(item.id).length;
    const totalDoses = item.times_per_day;
    const allTaken = takenDoses === totalDoses;
    const lowOnPills = needsRefill(item);

    return (
      <Card
        style={styles.medicationCard}
        onPress={() => navigation.navigate('MedicationDetails', { medicationId: item.id })}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={`${item.name}, ${item.dosage}, taken ${item.frequency}${item.is_active ? `, ${takenDoses} of ${totalDoses} doses taken today` : ', inactive'}`}
        accessibilityHint="Double tap to view medication details"
      >
        <Card.Content>
          <View style={styles.medicationHeader}>
            <View style={{ flex: 1 }}>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {item.name}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                {item.dosage} • {item.frequency}
              </Text>
            </View>
            {!item.is_active && (
              <Chip
                style={{ backgroundColor: theme.colors.surfaceVariant }}
                textStyle={{ color: theme.colors.onSurfaceVariant, fontSize: 11 }}
              >
                Inactive
              </Chip>
            )}
          </View>

          {item.is_active && (
            <>
              <Divider style={{ marginVertical: 12 }} />

              {/* Today's Schedule */}
              <View style={styles.scheduleSection}>
                <View style={styles.scheduleHeader}>
                  <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                    Today's Schedule
                  </Text>
                  <Chip
                    compact
                    style={{
                      backgroundColor: allTaken ? '#10B98120' : '#F59E0B20',
                      height: 24,
                    }}
                    textStyle={{
                      color: allTaken ? '#10B981' : '#F59E0B',
                      fontSize: 11,
                      fontWeight: '600',
                    }}
                  >
                    {takenDoses}/{totalDoses} taken
                  </Chip>
                </View>

                <View style={styles.timeSlots}>
                  {item.time_slots.map((time, index) => {
                    const taken = isTimeSlotTaken(item.id, time);
                    return (
                      <Chip
                        key={index}
                        icon={taken ? 'check-circle' : 'clock-outline'}
                        mode={taken ? 'flat' : 'outlined'}
                        selected={taken}
                        onPress={() => !taken && handleMarkAsTaken(item, time)}
                        style={[
                          styles.timeSlotChip,
                          taken && { backgroundColor: '#10B98120' }
                        ]}
                        textStyle={{
                          color: taken ? '#10B981' : theme.colors.onSurface,
                          fontSize: 12,
                        }}
                        accessible={true}
                        accessibilityRole="button"
                        accessibilityLabel={`${formatTimeSlot(time)} dose, ${taken ? 'already taken' : 'not taken yet'}`}
                        accessibilityHint={taken ? '' : 'Double tap to mark as taken'}
                      >
                        {formatTimeSlot(time)}
                      </Chip>
                    );
                  })}
                </View>
              </View>

              {/* Refill Warning */}
              {lowOnPills && (
                <Card style={[styles.warningCard, { backgroundColor: '#F59E0B20' }]}>
                  <Card.Content style={{ padding: 8 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <List.Icon icon="alert" color="#F59E0B" style={{ margin: 0 }} />
                      <Text variant="bodySmall" style={{ color: '#F59E0B', flex: 1 }}>
                        {item.pills_remaining} pills left - Refill needed soon
                      </Text>
                    </View>
                  </Card.Content>
                </Card>
              )}
            </>
          )}
        </Card.Content>
      </Card>
    );
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading medications...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Summary Card */}
      {medications.filter(m => m.is_active).length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.summaryContainer}
          contentContainerStyle={styles.summaryContent}
        >
          <Card style={[styles.summaryCard, { backgroundColor: theme.colors.primaryContainer }]}>
            <Card.Content>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Active
              </Text>
              <Text variant="headlineSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                {medications.filter(m => m.is_active).length}
              </Text>
            </Card.Content>
          </Card>

          <Card style={[styles.summaryCard, { backgroundColor: '#10B98120' }]}>
            <Card.Content>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Taken Today
              </Text>
              <Text variant="headlineSmall" style={{ color: '#10B981', fontWeight: 'bold' }}>
                {doseLogs.length}
              </Text>
            </Card.Content>
          </Card>

          <Card style={[styles.summaryCard, { backgroundColor: '#F59E0B20' }]}>
            <Card.Content>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Need Refill
              </Text>
              <Text variant="headlineSmall" style={{ color: '#F59E0B', fontWeight: 'bold' }}>
                {medications.filter(m => needsRefill(m)).length}
              </Text>
            </Card.Content>
          </Card>
        </ScrollView>
      )}

      <View style={styles.tabsContainer}>
        <SegmentedButtons
          value={selectedTab}
          onValueChange={(value) => setSelectedTab(value as MedicationStatus)}
          accessibilityLabel="Filter medications by status"
          buttons={[
            {
              value: 'active',
              label: 'Active',
              icon: 'pill',
            },
            {
              value: 'inactive',
              label: 'Inactive',
              icon: 'archive',
            },
            {
              value: 'all',
              label: 'All',
              icon: 'format-list-bulleted',
            },
          ]}
        />
      </View>

      <View style={styles.resultsHeader}>
        <Text variant="titleMedium" style={{ color: theme.colors.onBackground }}>
          {filteredMedications.length} {filteredMedications.length === 1 ? 'Medication' : 'Medications'}
        </Text>
        <SortMenu
          options={sortOptions}
          selectedId={sortBy}
          onSelect={setSortBy}
        />
      </View>

      <FlatList
        data={filteredMedications}
        renderItem={renderMedication}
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
            <List.Icon icon="pill" color={theme.colors.onSurfaceVariant} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              No {selectedTab !== 'all' ? selectedTab : ''} medications
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 4 }}>
              Add your medications to track doses and refills
            </Text>
          </View>
        }
      />

      <FAB
        icon="plus"
        label="Add Medication"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('AddMedication')}
        accessibilityLabel="Add new medication"
        accessibilityRole="button"
        accessibilityHint="Double tap to add a new medication to track"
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
  summaryContainer: {
    flexGrow: 0,
    paddingVertical: 16,
  },
  summaryContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  summaryCard: {
    width: 120,
    minHeight: 80,
  },
  tabsContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  medicationCard: {
    marginBottom: 12,
  },
  medicationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  scheduleSection: {
    gap: 8,
  },
  scheduleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  timeSlots: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeSlotChip: {
    minWidth: 100,
  },
  warningCard: {
    marginTop: 12,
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
