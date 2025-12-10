import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, FAB, Searchbar } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface Condition {
  id: string;
  name: string;
  status: 'active' | 'resolved' | 'in_remission';
  severity: 'mild' | 'moderate' | 'severe';
  diagnosed_date: string;
  resolved_date?: string;
  notes?: string;
  diagnosing_provider?: string;
  icd10_code?: string;
}

export default function ConditionsScreen({ navigation }: HealthStackScreenProps<'Conditions'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [conditions, setConditions] = useState<Condition[]>([]);
  const [filteredConditions, setFilteredConditions] = useState<Condition[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (auth.user) {
      fetchConditions();
    }
  }, [auth.user]);

  useEffect(() => {
    filterConditions();
  }, [searchQuery, conditions]);

  const fetchConditions = async () => {
    try {
      setLoading(true);

      // Mock data for now
      const mockConditions: Condition[] = [
        {
          id: '1',
          name: 'Type 2 Diabetes Mellitus',
          status: 'active',
          severity: 'moderate',
          diagnosed_date: '2020-03-15',
          diagnosing_provider: 'Dr. Sarah Johnson',
          icd10_code: 'E11.9',
          notes: 'Well controlled with medication',
        },
        {
          id: '2',
          name: 'Hypertension',
          status: 'active',
          severity: 'mild',
          diagnosed_date: '2019-08-22',
          diagnosing_provider: 'Dr. Sarah Johnson',
          icd10_code: 'I10',
          notes: 'Managed with lifestyle changes and medication',
        },
        {
          id: '3',
          name: 'Seasonal Allergies',
          status: 'active',
          severity: 'mild',
          diagnosed_date: '2018-04-10',
          diagnosing_provider: 'Dr. Michael Chen',
          icd10_code: 'J30.1',
        },
        {
          id: '4',
          name: 'Vitamin D Deficiency',
          status: 'resolved',
          severity: 'mild',
          diagnosed_date: '2022-01-05',
          resolved_date: '2022-06-15',
          diagnosing_provider: 'Dr. Sarah Johnson',
          icd10_code: 'E55.9',
          notes: 'Resolved with supplementation',
        },
        {
          id: '5',
          name: 'Anxiety Disorder',
          status: 'in_remission',
          severity: 'moderate',
          diagnosed_date: '2021-05-20',
          diagnosing_provider: 'Dr. Emily Rodriguez',
          icd10_code: 'F41.1',
          notes: 'In remission with therapy and medication',
        },
      ];

      setConditions(mockConditions);
      setFilteredConditions(mockConditions);
    } catch (error) {
      console.error('Error fetching conditions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterConditions = () => {
    if (!searchQuery) {
      setFilteredConditions(conditions);
      return;
    }

    const filtered = conditions.filter(
      (condition) =>
        condition.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        condition.diagnosing_provider?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setFilteredConditions(filtered);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return theme.colors.primary;
      case 'resolved':
        return '#10B981';
      case 'in_remission':
        return '#F59E0B';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'mild':
        return '#10B981';
      case 'moderate':
        return '#F59E0B';
      case 'severe':
        return '#EF4444';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const renderCondition = ({ item }: { item: Condition }) => (
    <Card
      style={styles.conditionCard}
      onPress={() => navigation.navigate('AddCondition', { conditionId: item.id })}
    >
      <Card.Content>
        <View style={styles.conditionHeader}>
          <View style={{ flex: 1 }}>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              {item.name}
            </Text>
            {item.icd10_code && (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                ICD-10: {item.icd10_code}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.chipRow}>
          <Chip
            style={{ backgroundColor: `${getStatusColor(item.status)}20` }}
            textStyle={{ color: getStatusColor(item.status), fontSize: 11, fontWeight: '600' }}
          >
            {item.status.toUpperCase().replace('_', ' ')}
          </Chip>
          <Chip
            style={{ backgroundColor: `${getSeverityColor(item.severity)}20`, marginLeft: 8 }}
            textStyle={{ color: getSeverityColor(item.severity), fontSize: 11, fontWeight: '600' }}
          >
            {item.severity.toUpperCase()}
          </Chip>
        </View>

        <View style={styles.infoRow}>
          <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Diagnosed: {formatDate(item.diagnosed_date)}
          </Text>
        </View>

        {item.resolved_date && (
          <View style={styles.infoRow}>
            <List.Icon icon="check-circle" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Resolved: {formatDate(item.resolved_date)}
            </Text>
          </View>
        )}

        {item.diagnosing_provider && (
          <View style={styles.infoRow}>
            <List.Icon icon="doctor" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.diagnosing_provider}
            </Text>
          </View>
        )}

        {item.notes && (
          <View style={styles.notesRow}>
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
          Loading conditions...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search conditions..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <FlatList
        data={filteredConditions}
        renderItem={renderCondition}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="clipboard-text" color={theme.colors.onSurfaceVariant} size={64} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 16 }}>
              No conditions found
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              Your health conditions will appear here
            </Text>
          </View>
        }
      />

      <FAB
        icon="plus"
        label="Add Condition"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('AddCondition', {})}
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
  conditionCard: {
    marginBottom: 12,
  },
  conditionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  chipRow: {
    flexDirection: 'row',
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
  notesRow: {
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
