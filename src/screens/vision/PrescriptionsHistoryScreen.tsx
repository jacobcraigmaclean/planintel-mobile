import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, Searchbar, Divider } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface Prescription {
  id: string;
  date: string;
  doctor: string;
  type: 'glasses' | 'contacts';
  od_sphere: string;
  od_cylinder: string;
  od_axis: string;
  od_add?: string;
  os_sphere: string;
  os_cylinder: string;
  os_axis: string;
  os_add?: string;
  pd?: string;
  notes?: string;
  is_current: boolean;
}

export default function PrescriptionsHistoryScreen({ navigation }: HealthStackScreenProps<'PrescriptionsHistory'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [filteredPrescriptions, setFilteredPrescriptions] = useState<Prescription[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (auth.user) {
      fetchPrescriptions();
    }
  }, [auth.user]);

  useEffect(() => {
    filterPrescriptions();
  }, [searchQuery, prescriptions]);

  const fetchPrescriptions = async () => {
    try {
      setLoading(true);

      // Mock data for now
      const mockPrescriptions: Prescription[] = [
        {
          id: '1',
          date: '2024-11-15',
          doctor: 'Dr. Emily Rodriguez',
          type: 'glasses',
          od_sphere: '-1.25',
          od_cylinder: '-0.50',
          od_axis: '180',
          os_sphere: '-1.50',
          os_cylinder: '-0.50',
          os_axis: '175',
          pd: '63',
          is_current: true,
          notes: 'Updated prescription for progressive lenses',
        },
        {
          id: '2',
          date: '2024-06-10',
          doctor: 'Dr. Emily Rodriguez',
          type: 'contacts',
          od_sphere: '-1.25',
          od_cylinder: '-0.50',
          od_axis: '180',
          os_sphere: '-1.50',
          os_cylinder: '-0.50',
          os_axis: '175',
          is_current: true,
          notes: 'Daily wear contact lenses',
        },
        {
          id: '3',
          date: '2023-11-20',
          doctor: 'Dr. Emily Rodriguez',
          type: 'glasses',
          od_sphere: '-1.00',
          od_cylinder: '-0.50',
          od_axis: '180',
          os_sphere: '-1.25',
          os_cylinder: '-0.50',
          os_axis: '175',
          pd: '63',
          is_current: false,
        },
        {
          id: '4',
          date: '2023-01-15',
          doctor: 'Dr. Robert Chen',
          type: 'glasses',
          od_sphere: '-0.75',
          od_cylinder: '-0.25',
          od_axis: '180',
          os_sphere: '-1.00',
          os_cylinder: '-0.25',
          os_axis: '175',
          pd: '63',
          is_current: false,
        },
        {
          id: '5',
          date: '2022-05-10',
          doctor: 'Dr. Robert Chen',
          type: 'contacts',
          od_sphere: '-0.75',
          od_cylinder: '-0.25',
          od_axis: '180',
          os_sphere: '-1.00',
          os_cylinder: '-0.25',
          os_axis: '175',
          is_current: false,
          notes: 'First contact lens prescription',
        },
      ];

      setPrescriptions(mockPrescriptions);
      setFilteredPrescriptions(mockPrescriptions);
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterPrescriptions = () => {
    if (!searchQuery) {
      setFilteredPrescriptions(prescriptions);
      return;
    }

    const filtered = prescriptions.filter(
      (prescription) =>
        prescription.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prescription.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prescription.notes?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setFilteredPrescriptions(filtered);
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
      case 'glasses':
        return theme.colors.primary;
      case 'contacts':
        return '#8B5CF6';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'glasses':
        return 'glasses';
      case 'contacts':
        return 'circle-outline';
      default:
        return 'eye';
    }
  };

  const renderPrescription = ({ item }: { item: Prescription }) => (
    <Card style={styles.prescriptionCard}>
      <Card.Content>
        <View style={styles.prescriptionHeader}>
          <View style={{ flex: 1 }}>
            <View style={styles.titleRow}>
              <List.Icon icon={getTypeIcon(item.type)} color={getTypeColor(item.type)} style={styles.typeIcon} />
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', flex: 1 }}>
                {item.type === 'glasses' ? 'Eyeglasses' : 'Contact Lenses'}
              </Text>
            </View>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4, marginLeft: 40 }}>
              {formatDate(item.date)} • {item.doctor}
            </Text>
          </View>
          <View>
            <Chip
              style={{ backgroundColor: `${getTypeColor(item.type)}20`, marginBottom: 8 }}
              textStyle={{ color: getTypeColor(item.type), fontSize: 11, fontWeight: '600' }}
            >
              {item.type.toUpperCase()}
            </Chip>
            {item.is_current && (
              <Chip
                style={{ backgroundColor: '#10B98120' }}
                textStyle={{ color: '#10B981', fontSize: 11, fontWeight: '600' }}
              >
                CURRENT
              </Chip>
            )}
          </View>
        </View>

        <Divider style={styles.divider} />

        <View style={styles.prescriptionDetails}>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
            Right Eye (OD)
          </Text>
          <View style={styles.valueRow}>
            <View style={styles.valueItem}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Sphere
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {item.od_sphere}
              </Text>
            </View>
            <View style={styles.valueItem}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Cylinder
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {item.od_cylinder}
              </Text>
            </View>
            <View style={styles.valueItem}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Axis
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {item.od_axis}
              </Text>
            </View>
            {item.od_add && (
              <View style={styles.valueItem}>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Add
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {item.od_add}
                </Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.prescriptionDetails}>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
            Left Eye (OS)
          </Text>
          <View style={styles.valueRow}>
            <View style={styles.valueItem}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Sphere
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {item.os_sphere}
              </Text>
            </View>
            <View style={styles.valueItem}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Cylinder
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {item.os_cylinder}
              </Text>
            </View>
            <View style={styles.valueItem}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Axis
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {item.os_axis}
              </Text>
            </View>
            {item.os_add && (
              <View style={styles.valueItem}>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Add
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {item.os_add}
                </Text>
              </View>
            )}
          </View>
        </View>

        {item.pd && (
          <View style={styles.pdSection}>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Pupillary Distance (PD)
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              {item.pd} mm
            </Text>
          </View>
        )}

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
          Loading prescriptions...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search prescriptions..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <FlatList
        data={filteredPrescriptions}
        renderItem={renderPrescription}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="glasses" color={theme.colors.onSurfaceVariant} size={64} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 16 }}>
              No prescriptions found
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              Your prescription history will appear here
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
    marginBottom: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  prescriptionCard: {
    marginBottom: 12,
  },
  prescriptionHeader: {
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
  divider: {
    marginBottom: 12,
  },
  prescriptionDetails: {
    marginBottom: 12,
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F3F4F6',
    padding: 12,
    borderRadius: 8,
  },
  valueItem: {
    alignItems: 'center',
  },
  pdSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    marginBottom: 12,
  },
  notesSection: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
