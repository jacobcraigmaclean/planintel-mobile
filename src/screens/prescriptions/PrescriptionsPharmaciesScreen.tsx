import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  ActivityIndicator,
  Button,
  Divider,
  List,
  Chip,
  SegmentedButtons,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';

interface Pharmacy {
  id: string;
  name: string;
  address: string;
  phone: string;
  is_preferred: boolean;
  distance: number;
}

interface Prescription {
  id: string;
  medication_name: string;
  dosage: string;
  prescribing_doctor: string;
  prescribed_date: string;
  refills_remaining: number;
  last_filled_date: string | null;
  pharmacy_id: string;
  status: 'active' | 'expired' | 'discontinued';
}

export default function PrescriptionsPharmaciesScreen({
  navigation,
}: MainStackScreenProps<'PrescriptionsPharmacies'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<'pharmacies' | 'prescriptions'>('pharmacies');
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);

  useEffect(() => {
    if (auth.user) {
      fetchData();
    }
  }, [auth.user, selectedTab]);

  const fetchData = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      if (selectedTab === 'pharmacies') {
        const { data: pharmaciesData } = await supabase
          .from('pharmacies')
          .select('*')
          .eq('user_id', auth.user.id)
          .order('is_preferred', { ascending: false });

        if (pharmaciesData) {
          setPharmacies(pharmaciesData);
        }
      } else {
        const { data: prescriptionsData } = await supabase
          .from('prescriptions')
          .select('*')
          .eq('user_id', auth.user.id)
          .order('prescribed_date', { ascending: false });

        if (prescriptionsData) {
          setPrescriptions(prescriptionsData);
        }
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#10B981';
      case 'expired':
        return '#F59E0B';
      case 'discontinued':
        return '#EF4444';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const renderPharmaciesTab = () => {
    const preferredPharmacy = pharmacies.find((p) => p.is_preferred);
    const otherPharmacies = pharmacies.filter((p) => !p.is_preferred);

    return (
      <View>
        {preferredPharmacy && (
          <>
            <Text variant="titleMedium" style={{ marginBottom: 12, fontWeight: '600' }}>
              Preferred Pharmacy
            </Text>
            <Card style={styles.pharmacyCard}>
              <Card.Content>
                <View style={styles.pharmacyHeader}>
                  <View style={{ flex: 1 }}>
                    <Text variant="titleLarge" style={{ fontWeight: '600' }}>
                      {preferredPharmacy.name}
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                      {preferredPharmacy.address}
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                      {preferredPharmacy.phone}
                    </Text>
                    <Text variant="bodySmall" style={{ color: theme.colors.primary, marginTop: 8 }}>
                      {preferredPharmacy.distance} miles away
                    </Text>
                  </View>
                  <Chip mode="flat" style={{ backgroundColor: theme.colors.primaryContainer }}>
                    Preferred
                  </Chip>
                </View>

                <View style={styles.pharmacyActions}>
                  <Button mode="outlined" style={{ flex: 1 }} icon="phone">
                    Call
                  </Button>
                  <Button mode="outlined" style={{ flex: 1 }} icon="directions">
                    Directions
                  </Button>
                </View>
              </Card.Content>
            </Card>
          </>
        )}

        {otherPharmacies.length > 0 && (
          <>
            <Text variant="titleMedium" style={{ marginTop: 16, marginBottom: 12, fontWeight: '600' }}>
              Other Pharmacies
            </Text>
            {otherPharmacies.map((pharmacy) => (
              <Card key={pharmacy.id} style={styles.pharmacyCard}>
                <Card.Content>
                  <View style={styles.pharmacyHeader}>
                    <View style={{ flex: 1 }}>
                      <Text variant="titleMedium" style={{ fontWeight: '600' }}>
                        {pharmacy.name}
                      </Text>
                      <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                        {pharmacy.address}
                      </Text>
                      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                        {pharmacy.distance} miles away
                      </Text>
                    </View>
                  </View>

                  <View style={styles.pharmacyActions}>
                    <Button mode="outlined" style={{ flex: 1 }}>
                      Set Preferred
                    </Button>
                    <Button mode="outlined" style={{ flex: 1 }} icon="phone">
                      Call
                    </Button>
                  </View>
                </Card.Content>
              </Card>
            ))}
          </>
        )}

        {pharmacies.length === 0 && (
          <Card style={styles.emptyCard}>
            <Card.Content style={{ alignItems: 'center', paddingVertical: 32 }}>
              <Text variant="titleMedium" style={{ marginBottom: 8 }}>
                No Pharmacies Found
              </Text>
              <Text
                variant="bodyMedium"
                style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 16 }}
              >
                Add a pharmacy to manage your prescriptions
              </Text>
              <Button mode="contained">Find Nearby Pharmacies</Button>
            </Card.Content>
          </Card>
        )}
      </View>
    );
  };

  const renderPrescriptionsTab = () => {
    if (prescriptions.length === 0) {
      return (
        <Card style={styles.emptyCard}>
          <Card.Content style={{ alignItems: 'center', paddingVertical: 32 }}>
            <Text variant="titleMedium" style={{ marginBottom: 8 }}>
              No Prescriptions Found
            </Text>
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center' }}
            >
              Your prescription history will appear here
            </Text>
          </Card.Content>
        </Card>
      );
    }

    return (
      <View>
        <Text variant="titleMedium" style={{ marginBottom: 12, fontWeight: '600' }}>
          Your Prescriptions
        </Text>
        {prescriptions.map((prescription) => (
          <Card key={prescription.id} style={styles.prescriptionCard}>
            <Card.Content>
              <View style={styles.prescriptionHeader}>
                <View style={{ flex: 1 }}>
                  <Text variant="titleMedium" style={{ fontWeight: '600' }}>
                    {prescription.medication_name}
                  </Text>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                    {prescription.dosage}
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                    Prescribed by {prescription.prescribing_doctor}
                  </Text>
                </View>
                <Chip
                  mode="flat"
                  style={{ backgroundColor: `${getStatusColor(prescription.status)}20` }}
                  textStyle={{ color: getStatusColor(prescription.status), fontSize: 12 }}
                >
                  {prescription.status.charAt(0).toUpperCase() + prescription.status.slice(1)}
                </Chip>
              </View>

              <Divider style={{ marginVertical: 12 }} />

              <View style={styles.prescriptionDetails}>
                <View style={styles.detailRow}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Prescribed Date:
                  </Text>
                  <Text variant="bodyMedium" style={{ fontWeight: '500' }}>
                    {new Date(prescription.prescribed_date).toLocaleDateString()}
                  </Text>
                </View>

                {prescription.last_filled_date && (
                  <View style={styles.detailRow}>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                      Last Filled:
                    </Text>
                    <Text variant="bodyMedium" style={{ fontWeight: '500' }}>
                      {new Date(prescription.last_filled_date).toLocaleDateString()}
                    </Text>
                  </View>
                )}

                <View style={styles.detailRow}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Refills Remaining:
                  </Text>
                  <Text
                    variant="bodyMedium"
                    style={{
                      fontWeight: '500',
                      color: prescription.refills_remaining === 0 ? '#EF4444' : theme.colors.onSurface,
                    }}
                  >
                    {prescription.refills_remaining}
                  </Text>
                </View>
              </View>

              {prescription.status === 'active' && prescription.refills_remaining > 0 && (
                <View style={styles.prescriptionActions}>
                  <Button mode="contained" style={{ flex: 1 }}>
                    Request Refill
                  </Button>
                  <Button mode="outlined" style={{ flex: 1 }}>
                    Compare Prices
                  </Button>
                </View>
              )}
            </Card.Content>
          </Card>
        ))}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.tabContainer}>
        <SegmentedButtons
          value={selectedTab}
          onValueChange={(value) => setSelectedTab(value as 'pharmacies' | 'prescriptions')}
          buttons={[
            { value: 'pharmacies', label: 'Pharmacies' },
            { value: 'prescriptions', label: 'Prescriptions' },
          ]}
        />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {selectedTab === 'pharmacies' ? renderPharmaciesTab() : renderPrescriptionsTab()}
        </View>
      </ScrollView>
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
  tabContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingTop: 8,
  },
  pharmacyCard: {
    marginBottom: 16,
  },
  pharmacyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  pharmacyActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  prescriptionCard: {
    marginBottom: 16,
  },
  prescriptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  prescriptionDetails: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  prescriptionActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  emptyCard: {
    marginTop: 24,
  },
});
