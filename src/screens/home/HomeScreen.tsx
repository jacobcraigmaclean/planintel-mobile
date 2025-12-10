import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Button, Surface, useTheme, Divider, List, Card, ActivityIndicator } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';

interface DashboardStats {
  totalRecords: number;
  recentRecords: number;
  providers: number;
  upcomingAppointments: number;
  totalMedications: number;
}

export default function HomeScreen({ navigation }: MainStackScreenProps<'Home'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [stats, setStats] = useState<DashboardStats>({
    totalRecords: 0,
    recentRecords: 0,
    providers: 0,
    upcomingAppointments: 0,
    totalMedications: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (auth.user) {
      fetchDashboardStats();
    }
  }, [auth.user]);

  const fetchDashboardStats = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      // Fetch health records data
      const { data: records } = await supabase
        .from('health_records')
        .select('created_at')
        .eq('patient_id', auth.user.id)
        .eq('is_visible', true)
        .is('deleted_at', null);

      const totalRecords = records?.length || 0;
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const recentRecords = records?.filter(r => new Date(r.created_at) > thirtyDaysAgo).length || 0;

      // Fetch providers count
      const { count: providersCount } = await supabase
        .from('healthcare_providers')
        .select('*', { count: 'exact', head: true });

      // Fetch upcoming appointments
      const now = new Date().toISOString();
      const { data: appointments } = await supabase
        .from('appointments')
        .select('id')
        .eq('user_id', auth.user.id)
        .in('status', ['scheduled', 'confirmed'])
        .gte('appointment_date', now);

      const upcomingAppointments = appointments?.length || 0;

      // Fetch medications count
      const { count: medicationsCount } = await supabase
        .from('medications')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', auth.user.id)
        .eq('is_active', true);

      setStats({
        totalRecords,
        recentRecords,
        providers: providersCount || 0,
        upcomingAppointments,
        totalMedications: medicationsCount || 0,
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Surface style={styles.card} elevation={2}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text variant="headlineMedium" style={[styles.title, { color: theme.colors.primary }]}>
              Welcome back!
            </Text>
            <Text variant="bodyMedium" style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
              {auth.user?.email}
            </Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
            <List.Icon
              icon="cog"
              color={theme.colors.primary}
            />
          </TouchableOpacity>
        </View>

        <Divider style={styles.divider} />

        {/* Quick Stats */}
        {loading ? (
          <View style={styles.loadingSection}>
            <ActivityIndicator size="small" color={theme.colors.primary} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
              Loading your health data...
            </Text>
          </View>
        ) : (
          <>
            <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              Your Health Summary
            </Text>

            <View style={styles.statsGrid}>
              <Card style={[styles.statCard, { backgroundColor: theme.colors.primaryContainer }]}>
                <Card.Content style={styles.statCardContent}>
                  <List.Icon icon="calendar-clock" color={theme.colors.primary} style={styles.statIcon} />
                  <Text variant="headlineSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                    {stats.upcomingAppointments}
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Upcoming
                  </Text>
                </Card.Content>
              </Card>

              <Card style={[styles.statCard, { backgroundColor: '#F59E0B20' }]}>
                <Card.Content style={styles.statCardContent}>
                  <List.Icon icon="pill" color="#F59E0B" style={styles.statIcon} />
                  <Text variant="headlineSmall" style={{ color: '#F59E0B', fontWeight: 'bold' }}>
                    {stats.totalMedications}
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Medications
                  </Text>
                </Card.Content>
              </Card>

              <Card style={[styles.statCard, { backgroundColor: '#10B98120' }]}>
                <Card.Content style={styles.statCardContent}>
                  <List.Icon icon="clipboard-pulse" color="#10B981" style={styles.statIcon} />
                  <Text variant="headlineSmall" style={{ color: '#10B981', fontWeight: 'bold' }}>
                    {stats.totalRecords}
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Health Vault
                  </Text>
                </Card.Content>
              </Card>

              <Card style={[styles.statCard, { backgroundColor: theme.colors.secondaryContainer }]}>
                <Card.Content style={styles.statCardContent}>
                  <List.Icon icon="hospital-building" color={theme.colors.secondary} style={styles.statIcon} />
                  <Text variant="headlineSmall" style={{ color: theme.colors.secondary, fontWeight: 'bold' }}>
                    {stats.providers}
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Providers
                  </Text>
                </Card.Content>
              </Card>
            </View>

            {stats.recentRecords > 0 && (
              <Card style={[styles.insightCard, { backgroundColor: theme.colors.tertiaryContainer }]}>
                <Card.Content>
                  <View style={styles.insightContent}>
                    <List.Icon icon="information" color={theme.colors.tertiary} />
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      You have {stats.recentRecords} new {stats.recentRecords === 1 ? 'record' : 'records'} in your Health Vault in the last 30 days
                    </Text>
                  </View>
                </Card.Content>
              </Card>
            )}
          </>
        )}

        <Divider style={styles.divider} />

        {/* Quick Actions */}
        <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
          Quick Actions
        </Text>

        <View style={styles.actionsGrid}>
          <List.Item
            title="Ask Planintel"
            description="Chat with AI about your healthcare"
            left={() => <List.Icon icon="robot" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('AskPlanIntel')}
            style={styles.actionItem}
          />
          <List.Item
            title="Medical Coverage"
            description="View medical insurance and provider"
            left={() => <List.Icon icon="medical-bag" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('MedicalCoverage')}
            style={styles.actionItem}
          />
          <List.Item
            title="Dental Coverage"
            description="View dental insurance and provider"
            left={() => <List.Icon icon="tooth" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('DentalCoverage')}
            style={styles.actionItem}
          />
          <List.Item
            title="Vision Coverage"
            description="View vision insurance and provider"
            left={() => <List.Icon icon="glasses" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('VisionCoverage')}
            style={styles.actionItem}
          />
          <List.Item
            title="Claims"
            description="Submit and track insurance claims"
            left={() => <List.Icon icon="file-document-outline" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('Claims')}
            style={styles.actionItem}
          />
          <List.Item
            title="Healthcare Payments"
            description="Manage expenses, FSA, and HSA"
            left={() => <List.Icon icon="cash" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('HealthcarePayments')}
            style={styles.actionItem}
          />
          <List.Item
            title="Cost Estimates"
            description="Estimate healthcare procedure costs"
            left={() => <List.Icon icon="calculator" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('CostEstimates')}
            style={styles.actionItem}
          />
          <List.Item
            title="Policy Library"
            description="View insurance policy documents"
            left={() => <List.Icon icon="folder-open" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('PolicyLibrary')}
            style={styles.actionItem}
          />
          <List.Item
            title="Prescriptions & Pharmacies"
            description="Manage prescriptions and pharmacies"
            left={() => <List.Icon icon="pill" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('PrescriptionsPharmacies')}
            style={styles.actionItem}
          />
          <List.Item
            title="Family Management"
            description="Manage family members and caregivers"
            left={() => <List.Icon icon="account-group" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('FamilyManagement')}
            style={styles.actionItem}
          />
          <List.Item
            title="Notifications"
            description="View your notifications"
            left={() => <List.Icon icon="bell" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('Notifications')}
            style={styles.actionItem}
          />
          <List.Item
            title="Messages"
            description="Secure messaging"
            left={() => <List.Icon icon="message-text" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('Messages')}
            style={styles.actionItem}
          />
          <List.Item
            title="Appointments"
            description="View and manage appointments"
            left={() => <List.Icon icon="calendar-clock" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('Appointments')}
            style={styles.actionItem}
          />
          <List.Item
            title="Medications"
            description="Track your medications"
            left={() => <List.Icon icon="pill" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('Medications')}
            style={styles.actionItem}
          />
          <List.Item
            title="Provider Search"
            description="Find healthcare providers"
            left={() => <List.Icon icon="magnify" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('ProviderSearch')}
            style={styles.actionItem}
          />
          <List.Item
            title="Insurance Cards"
            description="View your insurance cards"
            left={() => <List.Icon icon="card-account-details" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('InsuranceCards')}
            style={styles.actionItem}
          />
          <List.Item
            title="Health Vault"
            description="Access your health vault"
            left={() => <List.Icon icon="shield-lock" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('HealthRecords')}
            style={styles.actionItem}
          />
          <List.Item
            title="Health Analytics"
            description="View your health trends"
            left={() => <List.Icon icon="chart-line" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            onPress={() => navigation.navigate('HealthAnalytics')}
            style={styles.actionItem}
          />
        </View>

        <Button
          mode="outlined"
          onPress={handleSignOut}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Sign Out
        </Button>
      </Surface>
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
  card: {
    padding: 24,
    borderRadius: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    marginBottom: 8,
    fontWeight: 'bold',
  },
  subtitle: {
    marginBottom: 0,
  },
  divider: {
    marginVertical: 16,
  },
  loadingSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  sectionTitle: {
    marginBottom: 16,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    width: '48%',
    minHeight: 120,
  },
  statCardContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  statIcon: {
    margin: 0,
    marginBottom: 4,
  },
  insightCard: {
    marginBottom: 16,
  },
  insightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionsGrid: {
    marginBottom: 16,
  },
  actionItem: {
    paddingHorizontal: 0,
  },
  button: {
    marginTop: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
