import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, Searchbar, SegmentedButtons } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface LabResult {
  id: string;
  test_name: string;
  category: string;
  result_value: string;
  result_unit: string;
  reference_range: string;
  status: 'normal' | 'abnormal' | 'critical';
  ordered_date: string;
  result_date: string;
  ordering_provider: string;
  lab_name: string;
}

export default function LabResultsScreen({ navigation }: HealthStackScreenProps<'LabResults'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [labResults, setLabResults] = useState<LabResult[]>([]);
  const [filteredResults, setFilteredResults] = useState<LabResult[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    if (auth.user) {
      fetchLabResults();
    }
  }, [auth.user]);

  useEffect(() => {
    filterResults();
  }, [searchQuery, filterStatus, labResults]);

  const fetchLabResults = async () => {
    try {
      setLoading(true);

      // Mock data for now
      const mockResults: LabResult[] = [
        {
          id: '1',
          test_name: 'Complete Blood Count (CBC)',
          category: 'Hematology',
          result_value: '14.5',
          result_unit: 'g/dL',
          reference_range: '12.0-16.0',
          status: 'normal',
          ordered_date: '2024-12-01',
          result_date: '2024-12-02',
          ordering_provider: 'Dr. Sarah Johnson',
          lab_name: 'Quest Diagnostics',
        },
        {
          id: '2',
          test_name: 'Hemoglobin A1C',
          category: 'Chemistry',
          result_value: '6.2',
          result_unit: '%',
          reference_range: '< 5.7',
          status: 'abnormal',
          ordered_date: '2024-12-01',
          result_date: '2024-12-02',
          ordering_provider: 'Dr. Sarah Johnson',
          lab_name: 'Quest Diagnostics',
        },
        {
          id: '3',
          test_name: 'Total Cholesterol',
          category: 'Lipid Panel',
          result_value: '185',
          result_unit: 'mg/dL',
          reference_range: '< 200',
          status: 'normal',
          ordered_date: '2024-11-15',
          result_date: '2024-11-16',
          ordering_provider: 'Dr. Sarah Johnson',
          lab_name: 'LabCorp',
        },
        {
          id: '4',
          test_name: 'LDL Cholesterol',
          category: 'Lipid Panel',
          result_value: '105',
          result_unit: 'mg/dL',
          reference_range: '< 100',
          status: 'abnormal',
          ordered_date: '2024-11-15',
          result_date: '2024-11-16',
          ordering_provider: 'Dr. Sarah Johnson',
          lab_name: 'LabCorp',
        },
        {
          id: '5',
          test_name: 'HDL Cholesterol',
          category: 'Lipid Panel',
          result_value: '58',
          result_unit: 'mg/dL',
          reference_range: '> 40',
          status: 'normal',
          ordered_date: '2024-11-15',
          result_date: '2024-11-16',
          ordering_provider: 'Dr. Sarah Johnson',
          lab_name: 'LabCorp',
        },
        {
          id: '6',
          test_name: 'TSH',
          category: 'Thyroid',
          result_value: '2.1',
          result_unit: 'mIU/L',
          reference_range: '0.4-4.0',
          status: 'normal',
          ordered_date: '2024-10-20',
          result_date: '2024-10-21',
          ordering_provider: 'Dr. Sarah Johnson',
          lab_name: 'Quest Diagnostics',
        },
      ];

      setLabResults(mockResults);
      setFilteredResults(mockResults);
    } catch (error) {
      console.error('Error fetching lab results:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterResults = () => {
    let filtered = labResults;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (result) =>
          result.test_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          result.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter((result) => result.status === filterStatus);
    }

    setFilteredResults(filtered);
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
      case 'normal':
        return '#10B981';
      case 'abnormal':
        return '#F59E0B';
      case 'critical':
        return '#EF4444';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'normal':
        return 'check-circle';
      case 'abnormal':
        return 'alert-circle';
      case 'critical':
        return 'alert';
      default:
        return 'help-circle';
    }
  };

  const renderLabResult = ({ item }: { item: LabResult }) => (
    <Card
      style={styles.resultCard}
      onPress={() => navigation.navigate('LabResultDetail', { labResultId: item.id })}
    >
      <Card.Content>
        <View style={styles.resultHeader}>
          <View style={{ flex: 1 }}>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              {item.test_name}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
              {item.category}
            </Text>
          </View>
          <Chip
            icon={getStatusIcon(item.status)}
            style={{ backgroundColor: `${getStatusColor(item.status)}20` }}
            textStyle={{ color: getStatusColor(item.status), fontSize: 11, fontWeight: '600' }}
          >
            {item.status.toUpperCase()}
          </Chip>
        </View>

        <View style={styles.resultDetails}>
          <View style={styles.resultValue}>
            <Text variant="headlineSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
              {item.result_value} {item.result_unit}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
              Reference: {item.reference_range}
            </Text>
          </View>
        </View>

        <View style={styles.resultFooter}>
          <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} style={styles.footerIcon} />
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {formatDate(item.result_date)}
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginLeft: 16 }}>
            •
          </Text>
          <List.Icon icon="hospital-building" color={theme.colors.onSurfaceVariant} style={styles.footerIcon} />
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
            {item.lab_name}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading lab results...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search lab tests..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />

        <SegmentedButtons
          value={filterStatus}
          onValueChange={setFilterStatus}
          buttons={[
            { value: 'all', label: 'All' },
            { value: 'normal', label: 'Normal' },
            { value: 'abnormal', label: 'Abnormal' },
          ]}
          style={styles.segmentedButtons}
        />
      </View>

      <FlatList
        data={filteredResults}
        renderItem={renderLabResult}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="flask-empty" color={theme.colors.onSurfaceVariant} size={64} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 16 }}>
              No lab results found
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              Your lab test results will appear here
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
  resultCard: {
    marginBottom: 12,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  resultDetails: {
    marginBottom: 12,
  },
  resultValue: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  resultFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerIcon: {
    margin: 0,
    marginRight: 4,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
