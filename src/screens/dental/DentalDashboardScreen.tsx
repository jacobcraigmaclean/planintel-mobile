import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Button, Chip, Divider, ProgressBar } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface PrimaryDentist {
  id: string;
  name: string;
  practice: string;
  phone: string;
  address: string;
  lastVisit?: string;
  nextAppointment?: string;
}

interface DentalBenefits {
  annualMax: number;
  annualUsed: number;
  deductible: number;
  deductibleMet: number;
  coverageLevel: string;
}

export default function DentalDashboardScreen({ navigation }: HealthStackScreenProps<'DentalDashboard'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [primaryDentist, setPrimaryDentist] = useState<PrimaryDentist | null>(null);
  const [benefits, setBenefits] = useState<DentalBenefits | null>(null);

  useEffect(() => {
    if (auth.user) {
      fetchDentalData();
    }
  }, [auth.user]);

  const fetchDentalData = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      // Mock data for now
      setPrimaryDentist({
        id: 'dentist-1',
        name: 'Dr. Michael Chen',
        practice: 'Bright Smiles Dental',
        phone: '(555) 234-5678',
        address: '456 Dental Plaza, Los Angeles, CA 90002',
        lastVisit: '2024-09-20',
        nextAppointment: '2025-03-20',
      });

      setBenefits({
        annualMax: 2000,
        annualUsed: 650,
        deductible: 50,
        deductibleMet: 50,
        coverageLevel: 'PPO Plus',
      });

    } catch (error) {
      console.error('Error fetching dental data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading your dental information...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Primary Dentist Card */}
      {primaryDentist && (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.headerRow}>
              <List.Icon icon="tooth" color={theme.colors.primary} />
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold', flex: 1 }}>
                Primary Dentist
              </Text>
            </View>

            <View style={styles.providerInfo}>
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {primaryDentist.name}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {primaryDentist.practice}
              </Text>
            </View>

            <Divider style={styles.divider} />

            <List.Item
              title="Phone"
              description={primaryDentist.phone}
              left={() => <List.Icon icon="phone" color={theme.colors.primary} />}
              titleStyle={{ color: theme.colors.onSurface, fontSize: 14 }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
              style={styles.listItem}
            />

            <List.Item
              title="Address"
              description={primaryDentist.address}
              left={() => <List.Icon icon="map-marker" color={theme.colors.primary} />}
              titleStyle={{ color: theme.colors.onSurface, fontSize: 14 }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
              style={styles.listItem}
            />

            {primaryDentist.lastVisit && (
              <List.Item
                title="Last Visit"
                description={formatDate(primaryDentist.lastVisit)}
                left={() => <List.Icon icon="calendar-check" color={theme.colors.primary} />}
                titleStyle={{ color: theme.colors.onSurface, fontSize: 14 }}
                descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
                style={styles.listItem}
              />
            )}

            {primaryDentist.nextAppointment && (
              <List.Item
                title="Next Appointment"
                description={formatDate(primaryDentist.nextAppointment)}
                left={() => <List.Icon icon="calendar-clock" color={theme.colors.primary} />}
                titleStyle={{ color: theme.colors.onSurface, fontSize: 14 }}
                descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
                style={styles.listItem}
              />
            )}

            <View style={styles.buttonRow}>
              <Button
                mode="contained"
                icon="calendar-plus"
                onPress={() => {}}
                style={styles.actionButton}
                contentStyle={styles.buttonContent}
              >
                Book Appointment
              </Button>
              <Button
                mode="outlined"
                icon="phone"
                onPress={() => {}}
                style={styles.actionButton}
                contentStyle={styles.buttonContent}
              >
                Call Office
              </Button>
            </View>
          </Card.Content>
        </Card>
      )}

      {/* Benefits Summary Card */}
      {benefits && (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.headerRow}>
              <List.Icon icon="shield-check" color={theme.colors.primary} />
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold', flex: 1 }}>
                Dental Benefits
              </Text>
            </View>

            <Chip
              icon="certificate"
              style={{ backgroundColor: theme.colors.primaryContainer, alignSelf: 'flex-start', marginTop: 8 }}
              textStyle={{ color: theme.colors.primary }}
            >
              {benefits.coverageLevel}
            </Chip>

            <Divider style={styles.divider} />

            <View style={styles.benefitItem}>
              <View style={styles.benefitHeader}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                  Annual Maximum
                </Text>
                <Text variant="titleMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                  {formatCurrency(benefits.annualUsed)} / {formatCurrency(benefits.annualMax)}
                </Text>
              </View>
              <ProgressBar
                progress={benefits.annualUsed / benefits.annualMax}
                color={theme.colors.primary}
                style={styles.progressBar}
              />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {formatCurrency(benefits.annualMax - benefits.annualUsed)} remaining this year
              </Text>
            </View>

            <View style={styles.benefitItem}>
              <View style={styles.benefitHeader}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                  Deductible
                </Text>
                <Text variant="titleMedium" style={{ color: '#10B981', fontWeight: 'bold' }}>
                  {formatCurrency(benefits.deductibleMet)} / {formatCurrency(benefits.deductible)}
                </Text>
              </View>
              <ProgressBar
                progress={benefits.deductibleMet / benefits.deductible}
                color="#10B981"
                style={styles.progressBar}
              />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {benefits.deductibleMet >= benefits.deductible ? 'Deductible met!' : `${formatCurrency(benefits.deductible - benefits.deductibleMet)} remaining`}
              </Text>
            </View>

            <Button
              mode="outlined"
              icon="information"
              onPress={() => {}}
              style={styles.button}
              contentStyle={styles.buttonContent}
            >
              View Full Benefits
            </Button>
          </Card.Content>
        </Card>
      )}

      {/* Quick Actions */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Quick Actions
          </Text>

          <List.Item
            title="Dental Visits"
            description="View your dental visit history"
            left={() => <List.Icon icon="calendar-check" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('DentalVisits')}
            style={styles.listItem}
          />

          <List.Item
            title="Procedures"
            description="Review dental procedures and treatments"
            left={() => <List.Icon icon="medical-bag" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('DentalVisits')}
            style={styles.listItem}
          />

          <List.Item
            title="X-Rays"
            description="View dental x-ray images"
            left={() => <List.Icon icon="image" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('XRays')}
            style={styles.listItem}
          />

          <List.Item
            title="Tooth Chart"
            description="Interactive dental chart"
            left={() => <List.Icon icon="grid" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('ToothChart')}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>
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
    marginVertical: 16,
  },
  button: {
    marginTop: 16,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  providerInfo: {
    marginTop: 12,
  },
  listItem: {
    paddingHorizontal: 0,
    paddingVertical: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
  },
  benefitItem: {
    marginBottom: 20,
  },
  benefitHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
});
