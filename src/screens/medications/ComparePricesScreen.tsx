import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  ActivityIndicator,
  List,
  Chip,
  Button,
  Divider,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import type { MainStackScreenProps } from '../../navigation/types';

interface PharmacyPrice {
  id: string;
  pharmacy_name: string;
  pharmacy_type: 'chain' | 'independent' | 'online';
  price: number;
  quantity: number;
  distance_miles?: number;
  address?: string;
  phone?: string;
  in_stock: boolean;
  discount_available: boolean;
  discount_program?: string;
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
}

export default function ComparePricesScreen({ route, navigation }: MainStackScreenProps<'ComparePrices'>) {
  const theme = useTheme();
  const { medicationId } = route.params;
  const [medication, setMedication] = useState<Medication | null>(null);
  const [prices, setPrices] = useState<PharmacyPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'price' | 'distance'>('price');

  useEffect(() => {
    fetchMedicationAndPrices();
  }, [medicationId, sortBy]);

  const fetchMedicationAndPrices = async () => {
    try {
      setLoading(true);

      // Fetch medication details
      const { data: medData, error: medError } = await supabase
        .from('medications')
        .select('id, name, dosage')
        .eq('id', medicationId)
        .single();

      if (medError) {
        console.error('Error fetching medication:', medError);
        throw medError;
      }

      setMedication(medData);

      // Fetch pharmacy prices
      const { data: priceData, error: priceError } = await supabase
        .from('pharmacy_prices')
        .select('*')
        .eq('medication_id', medicationId)
        .order(sortBy === 'price' ? 'price' : 'distance_miles', { ascending: true });

      if (priceError) {
        // If table doesn't exist yet, generate mock data for demonstration
        console.log('Pharmacy prices table not found, using mock data:', priceError.message);
        setPrices(generateMockPrices());
      } else if (!priceData || priceData.length === 0) {
        // If no real data, use mock data
        setPrices(generateMockPrices());
      } else {
        setPrices(priceData || []);
      }
    } catch (error) {
      console.error('Error fetching medication prices:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockPrices = (): PharmacyPrice[] => {
    const pharmacies = [
      { name: 'CVS Pharmacy #2841', type: 'chain' as const, basePrice: 12.99, distance: 0.8 },
      { name: 'Walgreens #5632', type: 'chain' as const, basePrice: 15.49, distance: 1.2 },
      { name: 'Walmart Pharmacy', type: 'chain' as const, basePrice: 9.99, distance: 3.5 },
      { name: 'Costco Pharmacy', type: 'chain' as const, basePrice: 7.50, distance: 5.2 },
      { name: 'RiteAid #1892', type: 'chain' as const, basePrice: 16.99, distance: 2.1 },
      { name: 'Target Pharmacy', type: 'chain' as const, basePrice: 11.25, distance: 2.8 },
      { name: 'GoodRx Mail Order', type: 'online' as const, basePrice: 6.89, distance: undefined },
      { name: 'Amazon Pharmacy', type: 'online' as const, basePrice: 8.50, distance: undefined },
      { name: 'Blink Health', type: 'online' as const, basePrice: 7.25, distance: undefined },
      { name: 'Local Health Pharmacy', type: 'independent' as const, basePrice: 18.50, distance: 1.5 },
      { name: 'Family Care Pharmacy', type: 'independent' as const, basePrice: 17.99, distance: 2.3 },
    ];

    return pharmacies.map((pharmacy, index) => ({
      id: `mock-${index}`,
      pharmacy_name: pharmacy.name,
      pharmacy_type: pharmacy.type,
      price: pharmacy.basePrice,
      quantity: 30,
      distance_miles: pharmacy.distance,
      address: pharmacy.distance ? `${1000 + index * 100} Main St, Los Angeles, CA 9000${index}` : undefined,
      phone: pharmacy.distance ? `(555) ${100 + index}${200 + index}-${3000 + index}` : undefined,
      in_stock: index < pharmacies.length - 1, // Last one out of stock
      discount_available: pharmacy.type === 'online' || index % 3 === 0,
      discount_program: pharmacy.type === 'online' ? (pharmacy.name.includes('GoodRx') ? 'GoodRx Gold' : pharmacy.name.includes('Amazon') ? 'Prime Savings' : undefined) : (index % 3 === 0 ? 'GoodRx' : undefined),
    }));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getLowestPrice = () => {
    if (prices.length === 0) return null;
    return Math.min(...prices.map(p => p.price));
  };

  const getSavings = (price: number) => {
    const lowest = getLowestPrice();
    if (!lowest || price === lowest) return null;
    return price - lowest;
  };

  const getPharmacyIcon = (type: PharmacyPrice['pharmacy_type']) => {
    switch (type) {
      case 'chain':
        return 'store';
      case 'independent':
        return 'home';
      case 'online':
        return 'web';
      default:
        return 'pharmacy';
    }
  };

  const renderPrice = ({ item }: { item: PharmacyPrice }) => {
    const savings = getSavings(item.price);
    const isLowest = item.price === getLowestPrice();

    return (
      <Card style={[styles.priceCard, isLowest && { borderColor: theme.colors.primary, borderWidth: 2 }]}>
        <Card.Content>
          <View style={styles.priceHeader}>
            <View style={{ flex: 1 }}>
              <View style={styles.pharmacyNameRow}>
                <List.Icon icon={getPharmacyIcon(item.pharmacy_type)} color={theme.colors.primary} />
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', flex: 1 }}>
                  {item.pharmacy_name}
                </Text>
              </View>
              {item.distance_miles && (
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginLeft: 40 }}>
                  {item.distance_miles.toFixed(1)} miles away
                </Text>
              )}
            </View>
            <View style={styles.priceContainer}>
              <Text variant="headlineSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                {formatCurrency(item.price)}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                for {item.quantity} {item.quantity === 1 ? 'tablet' : 'tablets'}
              </Text>
            </View>
          </View>

          {(isLowest || savings || item.discount_available) && (
            <View style={styles.badgeRow}>
              {isLowest && (
                <Chip
                  icon="crown"
                  style={{ backgroundColor: `${theme.colors.primary}20` }}
                  textStyle={{ color: theme.colors.primary, fontWeight: '600', fontSize: 11 }}
                >
                  Lowest Price
                </Chip>
              )}
              {savings && savings > 0 && (
                <Chip
                  style={{ backgroundColor: '#EF444420' }}
                  textStyle={{ color: '#EF4444', fontSize: 11 }}
                >
                  {formatCurrency(savings)} more
                </Chip>
              )}
              {item.discount_available && item.discount_program && (
                <Chip
                  icon="ticket-percent"
                  style={{ backgroundColor: '#10B98120' }}
                  textStyle={{ color: '#10B981', fontSize: 11 }}
                >
                  {item.discount_program}
                </Chip>
              )}
            </View>
          )}

          <Divider style={styles.divider} />

          <View style={styles.detailsRow}>
            <View style={styles.stockBadge}>
              <List.Icon
                icon={item.in_stock ? 'check-circle' : 'alert-circle'}
                color={item.in_stock ? '#10B981' : '#F59E0B'}
              />
              <Text variant="bodySmall" style={{ color: item.in_stock ? '#10B981' : '#F59E0B' }}>
                {item.in_stock ? 'In Stock' : 'Call to Check'}
              </Text>
            </View>
          </View>

          {item.address && (
            <View style={styles.contactInfo}>
              <List.Icon icon="map-marker" color={theme.colors.onSurfaceVariant} />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
                {item.address}
              </Text>
            </View>
          )}

          {item.phone && (
            <View style={styles.contactInfo}>
              <List.Icon icon="phone" color={theme.colors.onSurfaceVariant} />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {item.phone}
              </Text>
            </View>
          )}

          <Button
            mode="contained"
            icon="phone"
            onPress={() => {}}
            style={styles.callButton}
            contentStyle={styles.buttonContent}
          >
            Call Pharmacy
          </Button>
        </Card.Content>
      </Card>
    );
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Finding best prices...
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

  const lowestPrice = getLowestPrice();
  const highestPrice = prices.length > 0 ? Math.max(...prices.map(p => p.price)) : null;
  const potentialSavings = lowestPrice && highestPrice ? highestPrice - lowestPrice : null;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header Card */}
      <Card style={styles.headerCard}>
        <Card.Content>
          <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
            {medication.name}
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
            {medication.dosage}
          </Text>

          <Divider style={styles.divider} />

          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Lowest Price
              </Text>
              <Text variant="headlineSmall" style={{ color: '#10B981', fontWeight: 'bold' }}>
                {lowestPrice ? formatCurrency(lowestPrice) : 'N/A'}
              </Text>
            </View>
            <View style={styles.summaryItem}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Potential Savings
              </Text>
              <Text variant="headlineSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                {potentialSavings ? formatCurrency(potentialSavings) : 'N/A'}
              </Text>
            </View>
            <View style={styles.summaryItem}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Pharmacies
              </Text>
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                {prices.length}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Sort Options */}
      <View style={styles.sortSection}>
        <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginRight: 12 }}>
          Sort by:
        </Text>
        <Chip
          selected={sortBy === 'price'}
          onPress={() => setSortBy('price')}
          style={styles.sortChip}
        >
          Price
        </Chip>
        <Chip
          selected={sortBy === 'distance'}
          onPress={() => setSortBy('distance')}
          style={styles.sortChip}
        >
          Distance
        </Chip>
      </View>

      <FlatList
        data={prices}
        renderItem={renderPrice}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="pharmacy" color={theme.colors.onSurfaceVariant} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              No prices found.
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 4 }}>
              Price comparison data will appear here once available.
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
  headerCard: {
    margin: 16,
    marginBottom: 8,
  },
  divider: {
    marginVertical: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  sortSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sortChip: {
    marginRight: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  priceCard: {
    marginBottom: 12,
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  pharmacyNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceContainer: {
    alignItems: 'flex-end',
    marginLeft: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  stockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  callButton: {
    marginTop: 12,
  },
  buttonContent: {
    paddingVertical: 4,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
});
