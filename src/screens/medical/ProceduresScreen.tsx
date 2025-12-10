import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, Searchbar, SegmentedButtons } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface Procedure {
  id: string;
  name: string;
  type: 'procedure' | 'surgery' | 'visit';
  date: string;
  provider: string;
  facility: string;
  cpt_code?: string;
  outcome?: string;
  notes?: string;
  follow_up_required: boolean;
  follow_up_date?: string;
}

export default function ProceduresScreen({ navigation }: HealthStackScreenProps<'Procedures'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [procedures, setProcedures] = useState<Procedure[]>([]);
  const [filteredProcedures, setFilteredProcedures] = useState<Procedure[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    if (auth.user) {
      fetchProcedures();
    }
  }, [auth.user]);

  useEffect(() => {
    filterProcedures();
  }, [searchQuery, filterType, procedures]);

  const fetchProcedures = async () => {
    try {
      setLoading(true);

      // Mock data for now
      const mockProcedures: Procedure[] = [
        {
          id: '1',
          name: 'Annual Physical Examination',
          type: 'visit',
          date: '2024-12-01',
          provider: 'Dr. Sarah Johnson',
          facility: 'Main Street Medical Center',
          cpt_code: '99213',
          outcome: 'Routine checkup completed successfully',
          follow_up_required: true,
          follow_up_date: '2025-12-01',
        },
        {
          id: '2',
          name: 'Colonoscopy',
          type: 'procedure',
          date: '2024-08-15',
          provider: 'Dr. Michael Chen',
          facility: 'Endoscopy Center',
          cpt_code: '45378',
          outcome: 'No abnormalities detected',
          notes: 'Sedation used. Next screening in 10 years.',
          follow_up_required: false,
        },
        {
          id: '3',
          name: 'Knee Arthroscopy',
          type: 'surgery',
          date: '2023-03-20',
          provider: 'Dr. Robert Williams',
          facility: 'Surgical Center',
          cpt_code: '29881',
          outcome: 'Meniscus tear repaired successfully',
          notes: 'Physical therapy prescribed for 6 weeks',
          follow_up_required: false,
        },
        {
          id: '4',
          name: 'Dermatology Consultation',
          type: 'visit',
          date: '2024-11-10',
          provider: 'Dr. Emily Rodriguez',
          facility: 'Skin Care Clinic',
          outcome: 'Suspicious mole biopsied',
          follow_up_required: true,
          follow_up_date: '2024-11-24',
        },
        {
          id: '5',
          name: 'Cardiac Stress Test',
          type: 'procedure',
          date: '2024-09-05',
          provider: 'Dr. Sarah Johnson',
          facility: 'Cardiology Department',
          cpt_code: '93015',
          outcome: 'Normal cardiac function',
          notes: 'No signs of coronary artery disease',
          follow_up_required: false,
        },
        {
          id: '6',
          name: 'Emergency Room Visit',
          type: 'visit',
          date: '2024-07-22',
          provider: 'Dr. James Martinez',
          facility: 'County Hospital ER',
          outcome: 'Treated for minor laceration',
          notes: 'Wound sutured and tetanus booster administered',
          follow_up_required: true,
          follow_up_date: '2024-08-05',
        },
      ];

      setProcedures(mockProcedures);
      setFilteredProcedures(mockProcedures);
    } catch (error) {
      console.error('Error fetching procedures:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProcedures = () => {
    let filtered = procedures;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (proc) =>
          proc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          proc.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
          proc.facility.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter((proc) => proc.type === filterType);
    }

    setFilteredProcedures(filtered);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'surgery':
        return '#EF4444';
      case 'procedure':
        return theme.colors.primary;
      case 'visit':
        return '#10B981';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'surgery':
        return 'scalpel';
      case 'procedure':
        return 'medical-bag';
      case 'visit':
        return 'stethoscope';
      default:
        return 'hospital-box';
    }
  };

  const renderProcedure = ({ item }: { item: Procedure }) => (
    <Card style={styles.procedureCard}>
      <Card.Content>
        <View style={styles.procedureHeader}>
          <View style={{ flex: 1 }}>
            <View style={styles.titleRow}>
              <List.Icon icon={getTypeIcon(item.type)} color={getTypeColor(item.type)} style={styles.typeIcon} />
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', flex: 1 }}>
                {item.name}
              </Text>
            </View>
            {item.cpt_code && (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4, marginLeft: 40 }}>
                CPT: {item.cpt_code}
              </Text>
            )}
          </View>
          <Chip
            style={{ backgroundColor: `${getTypeColor(item.type)}20` }}
            textStyle={{ color: getTypeColor(item.type), fontSize: 11, fontWeight: '600' }}
          >
            {item.type.toUpperCase()}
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
              {item.provider}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="hospital-building" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.facility}
            </Text>
          </View>
        </View>

        {item.outcome && (
          <View style={styles.outcomeSection}>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
              Outcome
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>
              {item.outcome}
            </Text>
          </View>
        )}

        {item.notes && (
          <View style={styles.notesSection}>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
              Notes
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface, fontStyle: 'italic' }}>
              {item.notes}
            </Text>
          </View>
        )}

        {item.follow_up_required && item.follow_up_date && (
          <View style={[styles.followUpBadge, { backgroundColor: '#F59E0B20' }]}>
            <List.Icon icon="calendar-alert" color="#F59E0B" style={{ margin: 0, marginRight: 8 }} />
            <Text variant="bodySmall" style={{ color: '#F59E0B', fontWeight: '600' }}>
              Follow-up: {formatDate(item.follow_up_date)}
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
          Loading procedures...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search procedures..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />

        <SegmentedButtons
          value={filterType}
          onValueChange={setFilterType}
          buttons={[
            { value: 'all', label: 'All' },
            { value: 'surgery', label: 'Surgery' },
            { value: 'procedure', label: 'Procedure' },
            { value: 'visit', label: 'Visit' },
          ]}
          style={styles.segmentedButtons}
        />
      </View>

      <FlatList
        data={filteredProcedures}
        renderItem={renderProcedure}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="hospital-box" color={theme.colors.onSurfaceVariant} size={64} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 16 }}>
              No procedures found
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              Your medical procedures and visits will appear here
            </Text>
          </View>
        }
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
  },
  procedureCard: {
    marginBottom: 12,
  },
  procedureHeader: {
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
  outcomeSection: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  notesSection: {
    marginBottom: 12,
  },
  followUpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
