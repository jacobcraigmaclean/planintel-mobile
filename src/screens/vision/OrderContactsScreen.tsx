import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Button, Chip, Divider, TextInput, SegmentedButtons } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface CurrentPrescription {
  od_sphere: string;
  od_cylinder: string;
  od_axis: string;
  os_sphere: string;
  os_cylinder: string;
  os_axis: string;
  doctor: string;
  date: string;
}

interface ContactLensOption {
  id: string;
  brand: string;
  type: 'daily' | 'biweekly' | 'monthly';
  price: number;
  coverage: number;
}

export default function OrderContactsScreen({ navigation }: HealthStackScreenProps<'OrderContacts'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [prescription, setPrescription] = useState<CurrentPrescription | null>(null);
  const [lensOptions, setLensOptions] = useState<ContactLensOption[]>([]);
  const [selectedLens, setSelectedLens] = useState<string | null>(null);
  const [quantity, setQuantity] = useState('3');
  const [shippingAddress, setShippingAddress] = useState('');

  useEffect(() => {
    if (auth.user) {
      fetchData();
    }
  }, [auth.user]);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Mock current prescription
      setPrescription({
        od_sphere: '-1.25',
        od_cylinder: '-0.50',
        od_axis: '180',
        os_sphere: '-1.50',
        os_cylinder: '-0.50',
        os_axis: '175',
        doctor: 'Dr. Emily Rodriguez',
        date: '2024-06-10',
      });

      // Mock contact lens options
      const mockLensOptions: ContactLensOption[] = [
        {
          id: '1',
          brand: 'Acuvue Oasys 1-Day',
          type: 'daily',
          price: 85,
          coverage: 70,
        },
        {
          id: '2',
          brand: 'Dailies Total1',
          type: 'daily',
          price: 95,
          coverage: 80,
        },
        {
          id: '3',
          brand: 'Acuvue Oasys',
          type: 'biweekly',
          price: 65,
          coverage: 55,
        },
        {
          id: '4',
          brand: 'Air Optix Aqua',
          type: 'monthly',
          price: 55,
          coverage: 50,
        },
        {
          id: '5',
          brand: 'Biofinity',
          type: 'monthly',
          price: 60,
          coverage: 50,
        },
      ];

      setLensOptions(mockLensOptions);
      setShippingAddress('123 Main St, Los Angeles, CA 90001');
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'daily':
        return '#10B981';
      case 'biweekly':
        return theme.colors.primary;
      case 'monthly':
        return '#8B5CF6';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case 'daily':
        return 'Daily Disposable';
      case 'biweekly':
        return 'Bi-Weekly';
      case 'monthly':
        return 'Monthly';
      default:
        return type;
    }
  };

  const calculateTotal = () => {
    if (!selectedLens) return { total: 0, coverage: 0, outOfPocket: 0 };

    const lens = lensOptions.find(l => l.id === selectedLens);
    if (!lens) return { total: 0, coverage: 0, outOfPocket: 0 };

    const qty = parseInt(quantity) || 1;
    const total = lens.price * qty;
    const coverage = lens.coverage * qty;
    const outOfPocket = total - coverage;

    return { total, coverage, outOfPocket };
  };

  const handleOrder = () => {
    if (!selectedLens) {
      Alert.alert('Selection Required', 'Please select contact lenses to order');
      return;
    }

    const { total, coverage, outOfPocket } = calculateTotal();
    const lens = lensOptions.find(l => l.id === selectedLens);

    Alert.alert(
      'Confirm Order',
      `Order ${quantity} boxes of ${lens?.brand}?\n\nTotal: ${formatCurrency(total)}\nInsurance: ${formatCurrency(coverage)}\nYour Cost: ${formatCurrency(outOfPocket)}`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Place Order',
          onPress: () => {
            Alert.alert('Success', 'Your contact lens order has been placed!', [
              { text: 'OK', onPress: () => navigation.goBack() },
            ]);
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading contact lens options...
        </Text>
      </View>
    );
  }

  const { total, coverage, outOfPocket } = calculateTotal();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Current Prescription */}
      {prescription && (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.headerRow}>
              <List.Icon icon="clipboard-text" color={theme.colors.primary} />
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold', flex: 1 }}>
                Current Prescription
              </Text>
            </View>

            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
              Prescribed by {prescription.doctor} on {formatDate(prescription.date)}
            </Text>

            <Divider style={styles.divider} />

            <View style={styles.prescriptionRow}>
              <View style={{ flex: 1 }}>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
                  OD (Right)
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>
                  SPH {prescription.od_sphere} / CYL {prescription.od_cylinder} / AXIS {prescription.od_axis}
                </Text>
              </View>
            </View>

            <View style={styles.prescriptionRow}>
              <View style={{ flex: 1 }}>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
                  OS (Left)
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>
                  SPH {prescription.os_sphere} / CYL {prescription.os_cylinder} / AXIS {prescription.os_axis}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      )}

      {/* Available Contact Lenses */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Available Contact Lenses
          </Text>

          {lensOptions.map((lens) => (
            <Card
              key={lens.id}
              style={[
                styles.lensCard,
                selectedLens === lens.id && { borderColor: theme.colors.primary, borderWidth: 2 },
              ]}
              onPress={() => setSelectedLens(lens.id)}
            >
              <Card.Content>
                <View style={styles.lensHeader}>
                  <View style={{ flex: 1 }}>
                    <Text variant="titleSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      {lens.brand}
                    </Text>
                    <Chip
                      style={{ backgroundColor: `${getTypeColor(lens.type)}20`, alignSelf: 'flex-start', marginTop: 4 }}
                      textStyle={{ color: getTypeColor(lens.type), fontSize: 10, fontWeight: '600' }}
                    >
                      {getTypeName(lens.type)}
                    </Chip>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text variant="titleMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                      {formatCurrency(lens.price)}
                    </Text>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                      per box
                    </Text>
                  </View>
                </View>

                <Divider style={{ marginVertical: 8 }} />

                <View style={styles.costRow}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Insurance Coverage:
                  </Text>
                  <Text variant="bodySmall" style={{ color: '#10B981', fontWeight: '600' }}>
                    {formatCurrency(lens.coverage)}
                  </Text>
                </View>
                <View style={styles.costRow}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Your Cost:
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    {formatCurrency(lens.price - lens.coverage)}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          ))}
        </Card.Content>
      </Card>

      {/* Order Details */}
      {selectedLens && (
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
              Order Details
            </Text>

            <TextInput
              label="Number of Boxes"
              value={quantity}
              onChangeText={setQuantity}
              mode="outlined"
              keyboardType="number-pad"
              style={styles.input}
            />

            <TextInput
              label="Shipping Address"
              value={shippingAddress}
              onChangeText={setShippingAddress}
              mode="outlined"
              multiline
              numberOfLines={2}
              style={styles.input}
            />

            <Divider style={styles.divider} />

            <View style={styles.totalSection}>
              <View style={styles.totalRow}>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                  Subtotal:
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {formatCurrency(total)}
                </Text>
              </View>
              <View style={styles.totalRow}>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                  Insurance Coverage:
                </Text>
                <Text variant="bodyMedium" style={{ color: '#10B981', fontWeight: '600' }}>
                  -{formatCurrency(coverage)}
                </Text>
              </View>
              <View style={[styles.totalRow, { marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#E5E7EB' }]}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                  Your Total:
                </Text>
                <Text variant="titleMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                  {formatCurrency(outOfPocket)}
                </Text>
              </View>
            </View>

            <Button
              mode="contained"
              icon="cart"
              onPress={handleOrder}
              style={styles.orderButton}
              contentStyle={styles.buttonContent}
            >
              Place Order
            </Button>
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  divider: {
    marginVertical: 12,
  },
  prescriptionRow: {
    marginBottom: 8,
  },
  lensCard: {
    marginBottom: 12,
    backgroundColor: '#FAFAFA',
  },
  lensHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  input: {
    marginBottom: 12,
  },
  totalSection: {
    marginBottom: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  orderButton: {
    marginTop: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
