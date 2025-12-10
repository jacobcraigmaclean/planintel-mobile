import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import {
  Text,
  Card,
  Searchbar,
  Chip,
  useTheme,
  ActivityIndicator,
  List,
  Badge,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import type { MainStackScreenProps } from '../../navigation/types';
import SortMenu, { SortOption } from '../../components/SortMenu';
import { cacheUtils, CACHE_KEYS } from '../../utils/cache';

interface Provider {
  id: string;
  name: string;
  specialty: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  phone: string;
  rating: number | null;
  accepts_new_patients: boolean;
  network_tier: string | null;
}

export default function ProviderSearchScreen({ navigation }: MainStackScreenProps<'ProviderSearch'>) {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [providers, setProviders] = useState<Provider[]>([]);
  const [filteredProviders, setFilteredProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('rating');

  const specialties = [
    'Primary Care',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Pediatrics',
    'Psychiatry',
  ];

  const sortOptions: SortOption[] = [
    { id: 'rating', label: 'Highest Rating' },
    { id: 'name', label: 'Name (A-Z)' },
    { id: 'distance', label: 'Distance' },
  ];

  useEffect(() => {
    fetchProviders();
  }, []);

  useEffect(() => {
    filterAndSortProviders();
  }, [searchQuery, selectedSpecialty, sortBy, providers]);

  const fetchProviders = async () => {
    try {
      setLoading(true);

      // Try to load from cache first
      const cachedProviders = await cacheUtils.get<Provider[]>(CACHE_KEYS.PROVIDERS);
      if (cachedProviders) {
        setProviders(cachedProviders);
        setFilteredProviders(cachedProviders);
        setLoading(false);
      }

      // Fetch from API
      const { data, error } = await supabase
        .from('healthcare_providers')
        .select('*')
        .order('rating', { ascending: false, nullsLast: true });

      if (error) throw error;

      // Update state and cache
      setProviders(data || []);
      setFilteredProviders(data || []);
      await cacheUtils.set(CACHE_KEYS.PROVIDERS, data || []);
    } catch (error) {
      console.error('Error fetching providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchProviders();
    setRefreshing(false);
  };

  const filterAndSortProviders = () => {
    let filtered = [...providers];

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(provider =>
        provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.city.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by specialty
    if (selectedSpecialty) {
      filtered = filtered.filter(provider =>
        provider.specialty.toLowerCase() === selectedSpecialty.toLowerCase()
      );
    }

    // Sort providers
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'name':
          return a.name.localeCompare(b.name);
        case 'distance':
          return 0; // Placeholder - would need actual distance calculation
        default:
          return 0;
      }
    });

    setFilteredProviders(filtered);
  };

  const renderProvider = ({ item }: { item: Provider }) => (
    <Card
      style={styles.providerCard}
      onPress={() => navigation.navigate('ProviderDetails', { providerId: item.id })}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${item.specialty}${item.rating ? `, rated ${item.rating.toFixed(1)} stars` : ''}${item.accepts_new_patients ? ', accepting new patients' : ''}`}
      accessibilityHint="Double tap to view provider details"
    >
      <Card.Content>
        <View style={styles.providerHeader}>
          <View style={{ flex: 1 }}>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              {item.name}
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.primary, marginTop: 4 }}>
              {item.specialty}
            </Text>
          </View>
          {item.rating && (
            <View style={styles.ratingContainer}>
              <List.Icon icon="star" color="#FFA500" />
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                {item.rating.toFixed(1)}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.providerDetails}>
          <View style={styles.detailRow}>
            <List.Icon icon="map-marker" color={theme.colors.onSurfaceVariant} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
              {item.address}, {item.city}, {item.state} {item.zip_code}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <List.Icon icon="phone" color={theme.colors.onSurfaceVariant} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.phone}
            </Text>
          </View>
        </View>

        <View style={styles.badges}>
          {item.accepts_new_patients && (
            <Badge style={[styles.badge, { backgroundColor: theme.colors.secondaryContainer }]}>
              Accepting New Patients
            </Badge>
          )}
          {item.network_tier && (
            <Badge style={[styles.badge, { backgroundColor: theme.colors.tertiaryContainer }]}>
              {item.network_tier} Network
            </Badge>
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
      <View style={styles.searchSection}>
        <Searchbar
          placeholder="Search by name, specialty, or city"
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
          accessibilityLabel="Search for providers"
          accessibilityHint="Enter provider name, specialty, or city to search"
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipContainer}
          contentContainerStyle={styles.chipContent}
        >
          {specialties.map((specialty) => (
            <Chip
              key={specialty}
              selected={selectedSpecialty === specialty}
              onPress={() => setSelectedSpecialty(
                selectedSpecialty === specialty ? null : specialty
              )}
              style={styles.chip}
              textStyle={{ fontSize: 12 }}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel={`Filter by ${specialty}`}
              accessibilityState={{ selected: selectedSpecialty === specialty }}
            >
              {specialty}
            </Chip>
          ))}
        </ScrollView>
      </View>

      <View style={styles.resultsHeader}>
        <Text variant="titleMedium" style={{ color: theme.colors.onBackground }}>
          {filteredProviders.length} {filteredProviders.length === 1 ? 'Provider' : 'Providers'} Found
        </Text>
        <SortMenu
          options={sortOptions}
          selectedId={sortBy}
          onSelect={setSortBy}
        />
      </View>

      <FlatList
        data={filteredProviders}
        renderItem={renderProvider}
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
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center' }}>
              No providers found matching your criteria.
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
  searchSection: {
    padding: 16,
    paddingBottom: 8,
  },
  searchbar: {
    marginBottom: 12,
  },
  chipContainer: {
    flexGrow: 0,
  },
  chipContent: {
    gap: 8,
  },
  chip: {
    marginRight: 0,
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
    marginLeft: 8,
  },
  providerDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  badge: {
    alignSelf: 'flex-start',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
});
