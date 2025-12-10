import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  ActivityIndicator,
  List,
  Chip,
  Divider,
  Button,
  Surface,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import type { MainStackScreenProps } from '../../navigation/types';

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
  side_effects: string | null;
  instructions: string | null;
  created_at: string;
  updated_at: string;
}

interface DoseLog {
  id: string;
  taken_at: string;
  scheduled_time: string;
}

export default function MedicationDetailsScreen({ route, navigation }: MainStackScreenProps<'MedicationDetails'>) {
  const theme = useTheme();
  const { medicationId } = route.params;
  const [medication, setMedication] = useState<Medication | null>(null);
  const [recentDoses, setRecentDoses] = useState<DoseLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMedicationDetails();
    fetchRecentDoses();
  }, [medicationId]);

  const fetchMedicationDetails = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('medications')
        .select('*')
        .eq('id', medicationId)
        .single();

      if (error) throw error;
      setMedication(data);
    } catch (error) {
      console.error('Error fetching medication details:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentDoses = async () => {
    try {
      const { data, error } = await supabase
        .from('medication_dose_logs')
        .select('id, taken_at, scheduled_time')
        .eq('medication_id', medicationId)
        .order('taken_at', { ascending: false })
        .limit(10);

      if (error) throw error;
      setRecentDoses(data || []);
    } catch (error) {
      console.error('Error fetching dose logs:', error);
    }
  };

  const handleToggleActive = async () => {
    if (!medication) return;

    try {
      const newStatus = !medication.is_active;
      const { error } = await supabase
        .from('medications')
        .update({
          is_active: newStatus,
          updated_at: new Date().toISOString(),
        })
        .eq('id', medicationId);

      if (error) throw error;

      setMedication({ ...medication, is_active: newStatus });
      Alert.alert(
        'Success',
        `Medication ${newStatus ? 'activated' : 'deactivated'} successfully`
      );
    } catch (error) {
      console.error('Error toggling medication status:', error);
      Alert.alert('Error', 'Failed to update medication status');
    }
  };

  const handleRequestRefill = () => {
    Alert.alert(
      'Request Refill',
      'This feature will be available soon. You will be able to request refills directly from your pharmacy.'
    );
  };

  const handleComparePrices = () => {
    navigation.navigate('ComparePrices', { medicationId });
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Medication',
      'Are you sure you want to delete this medication? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await supabase
                .from('medications')
                .delete()
                .eq('id', medicationId);

              if (error) throw error;

              Alert.alert('Success', 'Medication deleted successfully');
              navigation.goBack();
            } catch (error) {
              console.error('Error deleting medication:', error);
              Alert.alert('Error', 'Failed to delete medication');
            }
          },
        },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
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
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading medication details...
        </Text>
      </View>
    );
  }

  if (!medication) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground }}>
          Medication not found
        </Text>
      </View>
    );
  }

  const statusColor = medication.is_active ? '#10B981' : '#6B7280';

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
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                {medication.name}
              </Text>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {medication.dosage}
              </Text>
            </View>
            <Chip
              style={{ backgroundColor: `${statusColor}20` }}
              textStyle={{ color: statusColor, fontWeight: '600' }}
            >
              {medication.is_active ? 'Active' : 'Inactive'}
            </Chip>
          </View>
        </Card.Content>
      </Card>

      {/* Dosage Information */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Dosage Information
          </Text>

          <View style={styles.infoRow}>
            <List.Icon icon="pill" color={theme.colors.onSurfaceVariant} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Frequency
              </Text>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                {medication.frequency}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="clock-outline" color={theme.colors.onSurfaceVariant} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Times per Day
              </Text>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                {medication.times_per_day} {medication.times_per_day === 1 ? 'time' : 'times'}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="calendar-clock" color={theme.colors.onSurfaceVariant} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Scheduled Times
              </Text>
              <View style={styles.timeSlots}>
                {medication.time_slots.map((time, index) => (
                  <Chip key={index} compact style={{ marginRight: 8, marginTop: 4 }}>
                    {formatTimeSlot(time)}
                  </Chip>
                ))}
              </View>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Duration */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Duration
          </Text>

          <View style={styles.infoRow}>
            <List.Icon icon="calendar-start" color={theme.colors.onSurfaceVariant} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Start Date
              </Text>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                {formatDate(medication.start_date)}
              </Text>
            </View>
          </View>

          {medication.end_date && (
            <View style={styles.infoRow}>
              <List.Icon icon="calendar-end" color={theme.colors.onSurfaceVariant} />
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  End Date
                </Text>
                <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                  {formatDate(medication.end_date)}
                </Text>
              </View>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Prescription Details */}
      {(medication.prescribing_doctor || medication.pharmacy) && (
        <Card style={styles.section}>
          <Card.Content>
            <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              Prescription Details
            </Text>

            {medication.prescribing_doctor && (
              <View style={styles.infoRow}>
                <List.Icon icon="doctor" color={theme.colors.onSurfaceVariant} />
                <View style={{ flex: 1 }}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Prescribing Doctor
                  </Text>
                  <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                    {medication.prescribing_doctor}
                  </Text>
                </View>
              </View>
            )}

            {medication.pharmacy && (
              <View style={styles.infoRow}>
                <List.Icon icon="pharmacy" color={theme.colors.onSurfaceVariant} />
                <View style={{ flex: 1 }}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Pharmacy
                  </Text>
                  <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                    {medication.pharmacy}
                  </Text>
                </View>
              </View>
            )}

            {medication.refills_remaining !== null && (
              <View style={styles.infoRow}>
                <List.Icon icon="refresh" color={theme.colors.onSurfaceVariant} />
                <View style={{ flex: 1 }}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Refills Remaining
                  </Text>
                  <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                    {medication.refills_remaining}
                  </Text>
                </View>
              </View>
            )}

            {medication.pills_remaining !== null && (
              <View style={styles.infoRow}>
                <List.Icon icon="pill" color={theme.colors.onSurfaceVariant} />
                <View style={{ flex: 1 }}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Pills Remaining
                  </Text>
                  <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                    {medication.pills_remaining} pills
                  </Text>
                </View>
              </View>
            )}
          </Card.Content>
        </Card>
      )}

      {/* Instructions & Notes */}
      {(medication.instructions || medication.notes || medication.side_effects) && (
        <Card style={styles.section}>
          <Card.Content>
            <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              Additional Information
            </Text>

            {medication.instructions && (
              <>
                <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
                  Instructions
                </Text>
                <Surface style={[styles.textBox, { backgroundColor: theme.colors.surfaceVariant }]}>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                    {medication.instructions}
                  </Text>
                </Surface>
              </>
            )}

            {medication.side_effects && (
              <>
                <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8, marginTop: 12 }}>
                  Possible Side Effects
                </Text>
                <Surface style={[styles.textBox, { backgroundColor: theme.colors.surfaceVariant }]}>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                    {medication.side_effects}
                  </Text>
                </Surface>
              </>
            )}

            {medication.notes && (
              <>
                <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8, marginTop: 12 }}>
                  Notes
                </Text>
                <Surface style={[styles.textBox, { backgroundColor: theme.colors.surfaceVariant }]}>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                    {medication.notes}
                  </Text>
                </Surface>
              </>
            )}
          </Card.Content>
        </Card>
      )}

      {/* Recent Doses */}
      {recentDoses.length > 0 && (
        <Card style={styles.section}>
          <Card.Content>
            <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              Recent Doses
            </Text>

            {recentDoses.map((dose, index) => (
              <View key={dose.id}>
                {index > 0 && <Divider style={{ marginVertical: 8 }} />}
                <View style={styles.doseRow}>
                  <List.Icon icon="check-circle" color="#10B981" />
                  <View style={{ flex: 1 }}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                      {formatDateTime(dose.taken_at)}
                    </Text>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                      Scheduled: {formatTimeSlot(dose.scheduled_time)}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </Card.Content>
        </Card>
      )}

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <Button
          mode="contained"
          icon="autorenew"
          onPress={handleRequestRefill}
          style={styles.actionButton}
          contentStyle={styles.buttonContent}
        >
          Request Refill
        </Button>

        <Button
          mode="contained-tonal"
          icon="currency-usd"
          onPress={handleComparePrices}
          style={styles.actionButton}
          contentStyle={styles.buttonContent}
        >
          Compare Prices
        </Button>

        <Button
          mode="outlined"
          icon="pencil"
          onPress={() => navigation.navigate('AddMedication', { medicationId: medication.id })}
          style={styles.actionButton}
          contentStyle={styles.buttonContent}
        >
          Edit Medication
        </Button>

        <Button
          mode="outlined"
          icon={medication.is_active ? 'pause' : 'play'}
          onPress={handleToggleActive}
          style={styles.actionButton}
          contentStyle={styles.buttonContent}
        >
          {medication.is_active ? 'Deactivate' : 'Activate'}
        </Button>

        <Button
          mode="outlined"
          icon="delete"
          onPress={handleDelete}
          style={[styles.actionButton, { borderColor: '#EF4444' }]}
          textColor="#EF4444"
          contentStyle={styles.buttonContent}
        >
          Delete Medication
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
  timeSlots: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  textBox: {
    padding: 12,
    borderRadius: 8,
  },
  doseRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
