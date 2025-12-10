import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, Searchbar, SegmentedButtons } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { CareStackScreenProps } from '../../navigation/types';

interface Provider {
  id: string;
  name: string;
  specialty: string;
  facility: string;
  address: string;
  phone: string;
  distance: string;
  rating: number;
  accepting_new_patients: boolean;
  next_available: string;
  in_network: boolean;
}

export default function ProviderSearchScreen({ navigation }: CareStackScreenProps<'ProviderSearch'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [filteredProviders, setFilteredProviders] = useState<Provider[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    if (auth.user) {
      fetchProviders();
    }
  }, [auth.user]);

  useEffect(() => {
    filterProviders();
  }, [searchQuery, filterType, providers]);

  const fetchProviders = async () => {
    try {
      setLoading(true);

      // Mock data for now
      const mockProviders: Provider[] = [
        {
          id: '1',
          name: 'Dr. Sarah Johnson',
          specialty: 'Primary Care Physician',
          facility: 'Main Street Medical Center',
          address: '123 Main St, Los Angeles, CA 90001',
          phone: '(555) 123-4567',
          distance: '1.2 miles',
          rating: 4.8,
          accepting_new_patients: true,
          next_available: '2025-01-10',
          in_network: true,
        },
        {
          id: '2',
          name: 'Dr. Emily Rodriguez',
          specialty: 'Dermatologist',
          facility: 'Skin Care Clinic',
          address: '456 Oak Ave, Los Angeles, CA 90002',
          phone: '(555) 234-5678',
          distance: '2.5 miles',
          rating: 4.9,
          accepting_new_patients: true,
          next_available: '2025-01-08',
          in_network: true,
        },
        {
          id: '3',
          name: 'Dr. Jennifer Martinez',
          specialty: 'Dentist',
          facility: 'Bright Smile Dental',
          address: '789 Pine St, Los Angeles, CA 90003',
          phone: '(555) 345-6789',
          distance: '3.1 miles',
          rating: 4.7,
          accepting_new_patients: true,
          next_available: '2025-01-12',
          in_network: true,
        },
        {
          id: '4',
          name: 'Dr. Michael Chen',
          specialty: 'Cardiologist',
          facility: 'Heart Health Institute',
          address: '321 Elm St, Los Angeles, CA 90004',
          phone: '(555) 456-7890',
          distance: '4.3 miles',
          rating: 4.9,
          accepting_new_patients: true,
          next_available: '2025-01-15',
          in_network: true,
        },
        {
          id: '5',
          name: 'Dr. Robert Williams',
          specialty: 'Psychologist',
          facility: 'Mental Wellness Center',
          address: '654 Maple Dr, Los Angeles, CA 90005',
          phone: '(555) 567-8901',
          distance: '5.2 miles',
          rating: 4.6,
          accepting_new_patients: true,
          next_available: '2025-01-09',
          in_network: true,
        },
        {
          id: '6',
          name: 'Dr. Lisa Anderson',
          specialty: 'Orthopedic Surgeon',
          facility: 'Bone & Joint Specialists',
          address: '987 Cedar Ln, Los Angeles, CA 90006',
          phone: '(555) 678-9012',
          distance: '6.1 miles',
          rating: 4.8,
          accepting_new_patients: false,
          next_available: '2025-02-01',
          in_network: true,
        },
        {
          id: '7',
          name: 'Dr. David Kim',
          specialty: 'Ophthalmologist',
          facility: 'Vision Care Center',
          address: '147 Birch Rd, Los Angeles, CA 90007',
          phone: '(555) 789-0123',
          distance: '7.8 miles',
          rating: 4.7,
          accepting_new_patients: true,
          next_available: '2025-01-11',
          in_network: false,
        },
        {
          id: '8',
          name: 'Dr. Amanda Garcia',
          specialty: 'Primary Care Physician',
          facility: 'Community Health Clinic',
          address: '258 Willow Way, Los Angeles, CA 90008',
          phone: '(555) 890-1234',
          distance: '2.3 miles',
          rating: 4.5,
          accepting_new_patients: true,
          next_available: '2025-01-07',
          in_network: true,
        },
      ];

      setProviders(mockProviders);
      setFilteredProviders(mockProviders);
    } catch (error) {
      console.error('Error fetching providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProviders = () => {
    let filtered = providers;

    // Filter by type
    if (filterType === 'accepting') {
      filtered = filtered.filter((p) => p.accepting_new_patients);
    } else if (filterType === 'network') {
      filtered = filtered.filter((p) => p.in_network);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (provider) =>
          provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          provider.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
          provider.facility.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProviders(filtered);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const renderProvider = ({ item }: { item: Provider }) => (
    <Card
      style={styles.providerCard}
      onPress={() => navigation.navigate('ProviderDetails', { providerId: item.id })}
    >
      <Card.Content>
        <View style={styles.providerHeader}>
          <View style={{ flex: 1 }}>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              {item.name}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
              {item.specialty}
            </Text>
          </View>
          <View style={styles.ratingContainer}>
            <List.Icon icon="star" color="#F59E0B" style={{ margin: 0, marginRight: 4 }} />
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              {item.rating.toFixed(1)}
            </Text>
          </View>
        </View>

        <View style={styles.providerDetails}>
          <View style={styles.detailRow}>
            <List.Icon icon="hospital-building" color={theme.colors.onSurfaceVariant} style={styles.detailIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
              {item.facility}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <List.Icon icon="map-marker" color={theme.colors.onSurfaceVariant} style={styles.detailIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
              {item.distance} away
            </Text>
          </View>

          <View style={styles.detailRow}>
            <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} style={styles.detailIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
              Next available: {formatDate(item.next_available)}
            </Text>
          </View>
        </View>

        <View style={styles.chipsContainer}>
          {item.in_network && (
            <Chip
              style={{ backgroundColor: '#10B98120' }}
              textStyle={{ color: '#10B981', fontSize: 10, fontWeight: '600' }}
            >
              IN NETWORK
            </Chip>
          )}
          {item.accepting_new_patients && (
            <Chip
              style={{ backgroundColor: `${theme.colors.primary}20` }}
              textStyle={{ color: theme.colors.primary, fontSize: 10, fontWeight: '600' }}
            >
              ACCEPTING NEW PATIENTS
            </Chip>
          )}
        </View>
      </Card.Content>
    </Card>
  );

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading providers...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search by name, specialty, or facility..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />

        <SegmentedButtons
          value={filterType}
          onValueChange={setFilterType}
          buttons={[
            { value: 'all', label: 'All' },
            { value: 'accepting', label: 'Accepting' },
            { value: 'network', label: 'In Network' },
          ]}
          style={styles.segmentedButtons}
        />
      </View>

      <FlatList
        data={filteredProviders}
        renderItem={renderProvider}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="doctor" color={theme.colors.onSurfaceVariant} size={64} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 16 }}>
              No providers found
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              Try adjusting your search or filters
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
  providerCard: {
    marginBottom: 12,
  },
  providerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  providerDetails: {
    marginBottom: 12,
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
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
