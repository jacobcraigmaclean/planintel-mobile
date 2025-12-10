import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, FAB, Searchbar } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface DentalVisit {
  id: string;
  visit_type: 'cleaning' | 'exam' | 'treatment' | 'emergency';
  date: string;
  dentist: string;
  facility: string;
  reason: string;
  diagnosis?: string;
  treatment_provided?: string;
  next_visit_date?: string;
  cost: number;
  insurance_covered: number;
  notes?: string;
}

export default function DentalVisitsScreen({ navigation }: HealthStackScreenProps<'DentalVisits'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [visits, setVisits] = useState<DentalVisit[]>([]);
  const [filteredVisits, setFilteredVisits] = useState<DentalVisit[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (auth.user) {
      fetchVisits();
    }
  }, [auth.user]);

  useEffect(() => {
    filterVisits();
  }, [searchQuery, visits]);

  const fetchVisits = async () => {
    try {
      setLoading(true);

      // Mock data for now
      const mockVisits: DentalVisit[] = [
        {
          id: '1',
          visit_type: 'cleaning',
          date: '2024-12-01',
          dentist: 'Dr. Jennifer Martinez',
          facility: 'Bright Smile Dental',
          reason: 'Routine cleaning and exam',
          diagnosis: 'Good oral health',
          treatment_provided: 'Professional cleaning, fluoride treatment',
          next_visit_date: '2025-06-01',
          cost: 150,
          insurance_covered: 150,
          notes: 'No cavities detected',
        },
        {
          id: '2',
          visit_type: 'treatment',
          date: '2024-09-15',
          dentist: 'Dr. Jennifer Martinez',
          facility: 'Bright Smile Dental',
          reason: 'Tooth pain',
          diagnosis: 'Cavity in lower left molar',
          treatment_provided: 'Composite filling',
          cost: 280,
          insurance_covered: 224,
          notes: 'Follow up if sensitivity persists',
        },
        {
          id: '3',
          visit_type: 'exam',
          date: '2024-06-10',
          dentist: 'Dr. Jennifer Martinez',
          facility: 'Bright Smile Dental',
          reason: 'Six-month checkup',
          diagnosis: 'Minor plaque buildup',
          treatment_provided: 'X-rays, cleaning',
          next_visit_date: '2024-12-10',
          cost: 200,
          insurance_covered: 200,
        },
        {
          id: '4',
          visit_type: 'treatment',
          date: '2024-03-20',
          dentist: 'Dr. Robert Chen',
          facility: 'Dental Specialists Center',
          reason: 'Crown placement',
          diagnosis: 'Damaged tooth requiring crown',
          treatment_provided: 'Porcelain crown placed on upper right molar',
          cost: 1200,
          insurance_covered: 600,
          notes: 'Avoid hard foods for 24 hours',
        },
        {
          id: '5',
          visit_type: 'emergency',
          date: '2023-11-05',
          dentist: 'Dr. Sarah Thompson',
          facility: 'Emergency Dental Care',
          reason: 'Severe toothache',
          diagnosis: 'Infected tooth',
          treatment_provided: 'Root canal therapy',
          cost: 950,
          insurance_covered: 760,
          notes: 'Prescribed antibiotics',
        },
      ];

      setVisits(mockVisits);
      setFilteredVisits(mockVisits);
    } catch (error) {
      console.error('Error fetching dental visits:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterVisits = () => {
    if (!searchQuery) {
      setFilteredVisits(visits);
      return;
    }

    const filtered = visits.filter(
      (visit) =>
        visit.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
        visit.dentist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        visit.facility.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setFilteredVisits(filtered);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getVisitTypeColor = (type: string) => {
    switch (type) {
      case 'cleaning':
        return '#10B981';
      case 'exam':
        return theme.colors.primary;
      case 'treatment':
        return '#F59E0B';
      case 'emergency':
        return '#EF4444';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getVisitTypeIcon = (type: string) => {
    switch (type) {
      case 'cleaning':
        return 'tooth';
      case 'exam':
        return 'stethoscope';
      case 'treatment':
        return 'medical-bag';
      case 'emergency':
        return 'alert-circle';
      default:
        return 'hospital-box';
    }
  };

  const renderVisit = ({ item }: { item: DentalVisit }) => (
    <Card
      style={styles.visitCard}
      onPress={() => navigation.navigate('AddDentalVisit', { visitId: item.id })}
    >
      <Card.Content>
        <View style={styles.visitHeader}>
          <View style={{ flex: 1 }}>
            <View style={styles.titleRow}>
              <List.Icon icon={getVisitTypeIcon(item.visit_type)} color={getVisitTypeColor(item.visit_type)} style={styles.typeIcon} />
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', flex: 1 }}>
                {item.reason}
              </Text>
            </View>
          </View>
          <Chip
            style={{ backgroundColor: `${getVisitTypeColor(item.visit_type)}20` }}
            textStyle={{ color: getVisitTypeColor(item.visit_type), fontSize: 11, fontWeight: '600' }}
          >
            {item.visit_type.toUpperCase()}
          </Chip>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {formatDate(item.date)}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="doctor" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.dentist}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="hospital-building" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.facility}
            </Text>
          </View>
        </View>

        {item.diagnosis && (
          <View style={styles.diagnosisSection}>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
              Diagnosis
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>
              {item.diagnosis}
            </Text>
          </View>
        )}

        {item.treatment_provided && (
          <View style={styles.treatmentSection}>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
              Treatment
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>
              {item.treatment_provided}
            </Text>
          </View>
        )}

        <View style={styles.costSection}>
          <View style={styles.costRow}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Total Cost:
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              ${item.cost.toFixed(2)}
            </Text>
          </View>
          <View style={styles.costRow}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Insurance Covered:
            </Text>
            <Text variant="bodySmall" style={{ color: '#10B981', fontWeight: '600' }}>
              ${item.insurance_covered.toFixed(2)}
            </Text>
          </View>
          <View style={styles.costRow}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Your Cost:
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.primary, fontWeight: '600' }}>
              ${(item.cost - item.insurance_covered).toFixed(2)}
            </Text>
          </View>
        </View>

        {item.next_visit_date && (
          <View style={[styles.nextVisitBadge, { backgroundColor: theme.colors.primary + '20' }]}>
            <List.Icon icon="calendar-clock" color={theme.colors.primary} style={{ margin: 0, marginRight: 8 }} />
            <Text variant="bodySmall" style={{ color: theme.colors.primary, fontWeight: '600' }}>
              Next visit: {formatDate(item.next_visit_date)}
            </Text>
          </View>
        )}

        {item.notes && (
          <View style={styles.notesSection}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, fontStyle: 'italic' }}>
              Note: {item.notes}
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
          Loading dental visits...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search visits..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <FlatList
        data={filteredVisits}
        renderItem={renderVisit}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="tooth" color={theme.colors.onSurfaceVariant} size={64} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 16 }}>
              No dental visits found
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              Your dental visit history will appear here
            </Text>
          </View>
        }
      />

      <FAB
        icon="plus"
        label="Add Visit"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('AddDentalVisit', {})}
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
    marginBottom: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 80,
  },
  visitCard: {
    marginBottom: 12,
  },
  visitHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeIcon: {
    margin: 0,
    marginRight: 8,
  },
  infoSection: {
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoIcon: {
    margin: 0,
    marginRight: 4,
  },
  diagnosisSection: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  treatmentSection: {
    marginBottom: 12,
  },
  costSection: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  nextVisitBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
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
