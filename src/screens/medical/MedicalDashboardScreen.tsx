import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Button, Chip, Divider, ProgressBar } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface HealthScore {
  overall: number;
  physical: number;
  mental: number;
  lifestyle: number;
  lastUpdated: string;
}

interface PrimaryCareProvider {
  id: string;
  name: string;
  specialty: string;
  phone: string;
  address: string;
  lastVisit?: string;
  nextAppointment?: string;
}

interface Benefits {
  deductible: number;
  deductibleMet: number;
  outOfPocketMax: number;
  outOfPocketMet: number;
  coverageLevel: string;
}

export default function MedicalDashboardScreen({ navigation }: HealthStackScreenProps<'MedicalDashboard'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [healthScore, setHealthScore] = useState<HealthScore | null>(null);
  const [primaryCare, setPrimaryCare] = useState<PrimaryCareProvider | null>(null);
  const [benefits, setBenefits] = useState<Benefits | null>(null);

  useEffect(() => {
    if (auth.user) {
      fetchMedicalData();
    }
  }, [auth.user]);

  const fetchMedicalData = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      // For now, use mock data until we create the tables
      // In production, these would be real Supabase queries

      // Mock Health Score
      setHealthScore({
        overall: 82,
        physical: 85,
        mental: 78,
        lifestyle: 83,
        lastUpdated: new Date().toISOString(),
      });

      // Mock Primary Care Provider
      setPrimaryCare({
        id: 'pcp-1',
        name: 'Dr. Sarah Johnson',
        specialty: 'Family Medicine',
        phone: '(555) 123-4567',
        address: '123 Medical Center Dr, Los Angeles, CA 90001',
        lastVisit: '2024-11-15',
        nextAppointment: '2025-02-15',
      });

      // Mock Benefits
      setBenefits({
        deductible: 1500,
        deductibleMet: 850,
        outOfPocketMax: 5000,
        outOfPocketMet: 1200,
        coverageLevel: 'Gold PPO',
      });

    } catch (error) {
      console.error('Error fetching medical data:', error);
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10B981';
    if (score >= 60) return '#F59E0B';
    return '#EF4444';
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading your medical information...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Health Score Card */}
      {healthScore && (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.headerRow}>
              <View style={{ flex: 1 }}>
                <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                  Health Score
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  Last updated: {formatDate(healthScore.lastUpdated)}
                </Text>
              </View>
              <View style={styles.scoreCircle}>
                <Text variant="displaySmall" style={{ color: getScoreColor(healthScore.overall), fontWeight: 'bold' }}>
                  {healthScore.overall}
                </Text>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  /100
                </Text>
              </View>
            </View>

            <Divider style={styles.divider} />

            <View style={styles.scoreBreakdown}>
              <View style={styles.scoreItem}>
                <View style={styles.scoreItemHeader}>
                  <List.Icon icon="heart-pulse" color={theme.colors.primary} style={styles.scoreIcon} />
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                    Physical
                  </Text>
                </View>
                <ProgressBar
                  progress={healthScore.physical / 100}
                  color={getScoreColor(healthScore.physical)}
                  style={styles.progressBar}
                />
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  {healthScore.physical}/100
                </Text>
              </View>

              <View style={styles.scoreItem}>
                <View style={styles.scoreItemHeader}>
                  <List.Icon icon="brain" color={theme.colors.primary} style={styles.scoreIcon} />
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                    Mental
                  </Text>
                </View>
                <ProgressBar
                  progress={healthScore.mental / 100}
                  color={getScoreColor(healthScore.mental)}
                  style={styles.progressBar}
                />
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  {healthScore.mental}/100
                </Text>
              </View>

              <View style={styles.scoreItem}>
                <View style={styles.scoreItemHeader}>
                  <List.Icon icon="run" color={theme.colors.primary} style={styles.scoreIcon} />
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                    Lifestyle
                  </Text>
                </View>
                <ProgressBar
                  progress={healthScore.lifestyle / 100}
                  color={getScoreColor(healthScore.lifestyle)}
                  style={styles.progressBar}
                />
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  {healthScore.lifestyle}/100
                </Text>
              </View>
            </View>

            <Button
              mode="outlined"
              icon="chart-line"
              onPress={() => {}}
              style={styles.button}
              contentStyle={styles.buttonContent}
            >
              View Detailed Analysis
            </Button>
          </Card.Content>
        </Card>
      )}

      {/* Primary Care Provider Card */}
      {primaryCare && (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.headerRow}>
              <List.Icon icon="doctor" color={theme.colors.primary} />
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold', flex: 1 }}>
                Primary Care Provider
              </Text>
            </View>

            <View style={styles.providerInfo}>
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {primaryCare.name}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {primaryCare.specialty}
              </Text>
            </View>

            <Divider style={styles.divider} />

            <List.Item
              title="Phone"
              description={primaryCare.phone}
              left={() => <List.Icon icon="phone" color={theme.colors.primary} />}
              titleStyle={{ color: theme.colors.onSurface, fontSize: 14 }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
              style={styles.listItem}
            />

            <List.Item
              title="Address"
              description={primaryCare.address}
              left={() => <List.Icon icon="map-marker" color={theme.colors.primary} />}
              titleStyle={{ color: theme.colors.onSurface, fontSize: 14 }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
              style={styles.listItem}
            />

            {primaryCare.lastVisit && (
              <List.Item
                title="Last Visit"
                description={formatDate(primaryCare.lastVisit)}
                left={() => <List.Icon icon="calendar-check" color={theme.colors.primary} />}
                titleStyle={{ color: theme.colors.onSurface, fontSize: 14 }}
                descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
                style={styles.listItem}
              />
            )}

            {primaryCare.nextAppointment && (
              <List.Item
                title="Next Appointment"
                description={formatDate(primaryCare.nextAppointment)}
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
                Medical Benefits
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
                  Deductible
                </Text>
                <Text variant="titleMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                  {formatCurrency(benefits.deductibleMet)} / {formatCurrency(benefits.deductible)}
                </Text>
              </View>
              <ProgressBar
                progress={benefits.deductibleMet / benefits.deductible}
                color={theme.colors.primary}
                style={styles.progressBar}
              />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {Math.round((benefits.deductibleMet / benefits.deductible) * 100)}% met
              </Text>
            </View>

            <View style={styles.benefitItem}>
              <View style={styles.benefitHeader}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                  Out-of-Pocket Max
                </Text>
                <Text variant="titleMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                  {formatCurrency(benefits.outOfPocketMet)} / {formatCurrency(benefits.outOfPocketMax)}
                </Text>
              </View>
              <ProgressBar
                progress={benefits.outOfPocketMet / benefits.outOfPocketMax}
                color={theme.colors.secondary}
                style={styles.progressBar}
              />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {Math.round((benefits.outOfPocketMet / benefits.outOfPocketMax) * 100)}% met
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
            title="Vitals & Measurements"
            description="Track your health vitals"
            left={() => <List.Icon icon="heart-pulse" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('Vitals')}
            style={styles.listItem}
          />

          <List.Item
            title="Lab Results"
            description="View your lab test results"
            left={() => <List.Icon icon="flask" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('LabResults')}
            style={styles.listItem}
          />

          <List.Item
            title="Conditions"
            description="Manage health conditions"
            left={() => <List.Icon icon="clipboard-text" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('Conditions')}
            style={styles.listItem}
          />

          <List.Item
            title="Procedures & Visits"
            description="View medical history"
            left={() => <List.Icon icon="hospital-box" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('Procedures')}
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
  scoreCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  divider: {
    marginVertical: 16,
  },
  scoreBreakdown: {
    gap: 16,
  },
  scoreItem: {
    gap: 4,
  },
  scoreItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scoreIcon: {
    margin: 0,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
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
});
