import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Platform, FlatList, TouchableOpacity, Keyboard } from 'react-native';
import {
  Text,
  TextInput,
  Button,
  useTheme,
  SegmentedButtons,
  Chip,
  Divider,
  ActivityIndicator,
  Card,
  Badge,
  List,
} from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import { useMedicationSearch, type MedicationSuggestion } from '../../hooks/useMedicationSearch';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';
import { notificationService } from '../../utils/notifications';

type FrequencyType = 'daily' | 'weekly' | 'as_needed' | 'custom';

const TIME_SLOTS = [
  '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
  '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
  '18:00', '19:00', '20:00', '21:00', '22:00', '23:00',
];

export default function AddMedicationScreen({ navigation, route }: MainStackScreenProps<'AddMedication'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const medicationId = route.params?.medicationId;
  const isEditing = !!medicationId;

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  // FDA Medication Search
  const { medications: fdaMedications, loading: searchLoading, searchMedications, clearSearch } = useMedicationSearch();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Form fields
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState<FrequencyType>('daily');
  const [timesPerDay, setTimesPerDay] = useState(1);
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<string[]>([]);
  const [startDate, setStartDate] = useState(new Date());
  const [hasEndDate, setHasEndDate] = useState(false);
  const [endDate, setEndDate] = useState(new Date());
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [prescribingDoctor, setPrescribingDoctor] = useState('');
  const [pharmacy, setPharmacy] = useState('');
  const [refillsRemaining, setRefillsRemaining] = useState('');
  const [pillsRemaining, setPillsRemaining] = useState('');
  const [instructions, setInstructions] = useState('');
  const [sideEffects, setSideEffects] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (isEditing) {
      fetchMedication();
    }
  }, [medicationId]);

  const fetchMedication = async () => {
    if (!medicationId || !auth.user?.id) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('medications')
        .select('*')
        .eq('id', medicationId)
        .eq('user_id', auth.user.id)
        .single();

      if (error) throw error;

      if (data) {
        setName(data.name);
        setDosage(data.dosage);
        setFrequency(data.frequency);
        setTimesPerDay(data.times_per_day);
        setSelectedTimeSlots(data.time_slots || []);
        setStartDate(new Date(data.start_date));
        if (data.end_date) {
          setHasEndDate(true);
          setEndDate(new Date(data.end_date));
        }
        setPrescribingDoctor(data.prescribing_doctor || '');
        setPharmacy(data.pharmacy || '');
        setRefillsRemaining(data.refills_remaining?.toString() || '');
        setPillsRemaining(data.pills_remaining?.toString() || '');
        setInstructions(data.instructions || '');
        setSideEffects(data.side_effects || '');
        setNotes(data.notes || '');
      }
    } catch (error) {
      console.error('Error fetching medication:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMedicationSearch = useCallback(async (query: string) => {
    setSearchQuery(query);
    setName(query);

    if (query.length >= 2) {
      setShowSuggestions(true);
      await searchMedications(query);
    } else {
      setShowSuggestions(false);
      clearSearch();
    }
  }, [searchMedications, clearSearch]);

  const handleSelectMedication = (medication: MedicationSuggestion) => {
    setName(medication.drug_name);
    setSearchQuery(medication.drug_name);
    setShowSuggestions(false);
    clearSearch();
    Keyboard.dismiss();
  };

  const handleTimeSlotToggle = (time: string) => {
    setSelectedTimeSlots(prev => {
      if (prev.includes(time)) {
        return prev.filter(t => t !== time);
      } else if (prev.length < timesPerDay) {
        return [...prev, time].sort();
      }
      return prev;
    });
  };

  const handleSave = async () => {
    if (!auth.user?.id) return;

    // Validation
    if (!name.trim()) {
      alert('Please enter medication name');
      return;
    }
    if (!dosage.trim()) {
      alert('Please enter dosage');
      return;
    }
    if (selectedTimeSlots.length === 0) {
      alert('Please select at least one time slot');
      return;
    }

    try {
      setSaving(true);

      const medicationData = {
        user_id: auth.user.id,
        name: name.trim(),
        dosage: dosage.trim(),
        frequency,
        times_per_day: timesPerDay,
        time_slots: selectedTimeSlots,
        start_date: startDate.toISOString().split('T')[0],
        end_date: hasEndDate ? endDate.toISOString().split('T')[0] : null,
        is_active: true,
        prescribing_doctor: prescribingDoctor.trim() || null,
        pharmacy: pharmacy.trim() || null,
        refills_remaining: refillsRemaining ? parseInt(refillsRemaining) : null,
        pills_remaining: pillsRemaining ? parseInt(pillsRemaining) : null,
        instructions: instructions.trim() || null,
        side_effects: sideEffects.trim() || null,
        notes: notes.trim() || null,
      };

      let savedMedicationId = medicationId;

      if (isEditing) {
        const { error } = await supabase
          .from('medications')
          .update(medicationData)
          .eq('id', medicationId);

        if (error) throw error;

        // Cancel existing notifications before rescheduling
        await notificationService.cancelNotificationsForItem(medicationId!);
      } else {
        const { data, error } = await supabase
          .from('medications')
          .insert(medicationData)
          .select()
          .single();

        if (error) throw error;
        savedMedicationId = data.id;
      }

      // Schedule daily medication reminders
      if (savedMedicationId && selectedTimeSlots.length > 0) {
        await notificationService.scheduleDailyMedicationReminder(
          savedMedicationId,
          name.trim(),
          dosage.trim(),
          selectedTimeSlots
        );
      }

      navigation.goBack();
    } catch (error) {
      console.error('Error saving medication:', error);
      alert('Failed to save medication. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const formatTimeSlot = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Basic Information */}
        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Basic Information
          </Text>

          <View>
            <TextInput
              label="Medication Name *"
              value={name}
              onChangeText={handleMedicationSearch}
              mode="outlined"
              style={styles.input}
              placeholder="e.g., Lisinopril"
              right={searchLoading ? <TextInput.Icon icon={() => <ActivityIndicator size="small" />} /> : undefined}
            />

            {/* FDA Medication Suggestions */}
            {showSuggestions && fdaMedications.length > 0 && (
              <Card style={[styles.suggestionsCard, { backgroundColor: theme.colors.surface }]} elevation={3}>
                <Card.Content style={{ padding: 0 }}>
                  <FlatList
                    data={fdaMedications}
                    keyExtractor={(item, index) => `${item.drug_name}-${index}`}
                    style={styles.suggestionsList}
                    renderItem={({ item }) => (
                      <TouchableOpacity onPress={() => handleSelectMedication(item)}>
                        <List.Item
                          title={item.drug_name}
                          description={item.generic_name ? `Generic: ${item.generic_name}` : undefined}
                          left={() => <List.Icon icon="pill" color={theme.colors.primary} />}
                          right={() => (
                            <Badge
                              style={{
                                backgroundColor: item.type === 'brand' ? theme.colors.primaryContainer : theme.colors.secondaryContainer,
                                alignSelf: 'center',
                              }}
                            >
                              {item.type === 'brand' ? 'Brand' : 'Generic'}
                            </Badge>
                          )}
                          style={{ paddingVertical: 4 }}
                        />
                      </TouchableOpacity>
                    )}
                    ItemSeparatorComponent={() => <Divider />}
                  />
                </Card.Content>
              </Card>
            )}

            {/* Show hint when user hasn't typed enough */}
            {searchQuery.length > 0 && searchQuery.length < 2 && (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                Type at least 2 characters to search FDA database
              </Text>
            )}

            {/* Show powered by FDA badge */}
            {searchQuery.length >= 2 && (
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                <List.Icon icon="database-search" color={theme.colors.onSurfaceVariant} style={{ margin: 0, marginRight: 4 }} />
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Powered by OpenFDA Database
                </Text>
              </View>
            )}
          </View>

          <TextInput
            label="Dosage *"
            value={dosage}
            onChangeText={setDosage}
            mode="outlined"
            style={styles.input}
            placeholder="e.g., 10mg"
          />
        </View>

        <Divider style={styles.divider} />

        {/* Schedule */}
        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Schedule
          </Text>

          <Text variant="labelMedium" style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
            Frequency
          </Text>
          <SegmentedButtons
            value={frequency}
            onValueChange={(value) => setFrequency(value as FrequencyType)}
            buttons={[
              { value: 'daily', label: 'Daily' },
              { value: 'weekly', label: 'Weekly' },
              { value: 'as_needed', label: 'As Needed' },
            ]}
            style={styles.segmentedButtons}
          />

          {frequency === 'daily' && (
            <>
              <Text variant="labelMedium" style={[styles.label, { color: theme.colors.onSurfaceVariant, marginTop: 16 }]}>
                Times per day
              </Text>
              <View style={styles.timesPerDayContainer}>
                {[1, 2, 3, 4].map(num => (
                  <Chip
                    key={num}
                    selected={timesPerDay === num}
                    onPress={() => {
                      setTimesPerDay(num);
                      setSelectedTimeSlots(prev => prev.slice(0, num));
                    }}
                    style={styles.timesChip}
                  >
                    {num}x
                  </Chip>
                ))}
              </View>

              <Text variant="labelMedium" style={[styles.label, { color: theme.colors.onSurfaceVariant, marginTop: 16 }]}>
                Select {timesPerDay} time slot{timesPerDay > 1 ? 's' : ''} *
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 12 }}>
                {selectedTimeSlots.length} of {timesPerDay} selected
              </Text>
              <View style={styles.timeSlotsGrid}>
                {TIME_SLOTS.map(time => (
                  <Chip
                    key={time}
                    selected={selectedTimeSlots.includes(time)}
                    onPress={() => handleTimeSlotToggle(time)}
                    style={styles.timeSlotChip}
                    textStyle={{ fontSize: 12 }}
                  >
                    {formatTimeSlot(time)}
                  </Chip>
                ))}
              </View>
            </>
          )}
        </View>

        <Divider style={styles.divider} />

        {/* Duration */}
        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Duration
          </Text>

          <Text variant="labelMedium" style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
            Start Date
          </Text>
          <Button
            mode="outlined"
            onPress={() => setShowStartDatePicker(true)}
            style={styles.dateButton}
            contentStyle={styles.dateButtonContent}
          >
            {startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </Button>
          {showStartDatePicker && (
            <DateTimePicker
              value={startDate}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(_, date) => {
                setShowStartDatePicker(Platform.OS === 'ios');
                if (date) setStartDate(date);
              }}
            />
          )}

          <View style={styles.checkboxRow}>
            <Chip
              selected={hasEndDate}
              onPress={() => setHasEndDate(!hasEndDate)}
              icon={hasEndDate ? 'check-circle' : 'circle-outline'}
            >
              Set end date
            </Chip>
          </View>

          {hasEndDate && (
            <>
              <Text variant="labelMedium" style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
                End Date
              </Text>
              <Button
                mode="outlined"
                onPress={() => setShowEndDatePicker(true)}
                style={styles.dateButton}
                contentStyle={styles.dateButtonContent}
              >
                {endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </Button>
              {showEndDatePicker && (
                <DateTimePicker
                  value={endDate}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  minimumDate={startDate}
                  onChange={(_, date) => {
                    setShowEndDatePicker(Platform.OS === 'ios');
                    if (date) setEndDate(date);
                  }}
                />
              )}
            </>
          )}
        </View>

        <Divider style={styles.divider} />

        {/* Prescription Details */}
        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Prescription Details
          </Text>

          <TextInput
            label="Prescribing Doctor"
            value={prescribingDoctor}
            onChangeText={setPrescribingDoctor}
            mode="outlined"
            style={styles.input}
            placeholder="e.g., Dr. Smith"
          />

          <TextInput
            label="Pharmacy"
            value={pharmacy}
            onChangeText={setPharmacy}
            mode="outlined"
            style={styles.input}
            placeholder="e.g., CVS Pharmacy"
          />

          <View style={styles.row}>
            <TextInput
              label="Refills Remaining"
              value={refillsRemaining}
              onChangeText={setRefillsRemaining}
              mode="outlined"
              style={[styles.input, styles.halfInput]}
              keyboardType="number-pad"
              placeholder="0"
            />

            <TextInput
              label="Pills Remaining"
              value={pillsRemaining}
              onChangeText={setPillsRemaining}
              mode="outlined"
              style={[styles.input, styles.halfInput]}
              keyboardType="number-pad"
              placeholder="0"
            />
          </View>
        </View>

        <Divider style={styles.divider} />

        {/* Additional Information */}
        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Additional Information
          </Text>

          <TextInput
            label="Instructions"
            value={instructions}
            onChangeText={setInstructions}
            mode="outlined"
            style={styles.input}
            multiline
            numberOfLines={3}
            placeholder="e.g., Take with food"
          />

          <TextInput
            label="Side Effects"
            value={sideEffects}
            onChangeText={setSideEffects}
            mode="outlined"
            style={styles.input}
            multiline
            numberOfLines={3}
            placeholder="e.g., May cause dizziness"
          />

          <TextInput
            label="Notes"
            value={notes}
            onChangeText={setNotes}
            mode="outlined"
            style={styles.input}
            multiline
            numberOfLines={3}
            placeholder="Additional notes..."
          />
        </View>
      </ScrollView>

      {/* Footer Buttons */}
      <View style={[styles.footer, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.outline }]}>
        <Button
          mode="outlined"
          onPress={() => navigation.goBack()}
          style={styles.footerButton}
          disabled={saving}
        >
          Cancel
        </Button>
        <Button
          mode="contained"
          onPress={handleSave}
          style={styles.footerButton}
          loading={saving}
          disabled={saving}
        >
          {isEditing ? 'Update' : 'Save'}
        </Button>
      </View>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 4,
  },
  label: {
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    backgroundColor: 'transparent',
  },
  suggestionsCard: {
    marginTop: 8,
    maxHeight: 300,
  },
  suggestionsList: {
    maxHeight: 300,
  },
  divider: {
    marginVertical: 24,
  },
  segmentedButtons: {
    marginTop: 8,
  },
  timesPerDayContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  timesChip: {
    minWidth: 60,
  },
  timeSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeSlotChip: {
    minWidth: 90,
  },
  dateButton: {
    marginTop: 4,
  },
  dateButtonContent: {
    justifyContent: 'flex-start',
  },
  checkboxRow: {
    marginTop: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    borderTopWidth: 1,
  },
  footerButton: {
    flex: 1,
  },
});
