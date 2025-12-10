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
  ProgressBar,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';
import { Svg, Circle, Text as SvgText } from 'react-native-svg';

interface PrimaryDentist {
  id: string;
  name: string;
  specialty: string;
  address: string;
  phone: string;
}

interface InsuranceBenefit {
  id: string;
  coverage_type: string;
  deductible: number;
  deductible_met: number;
  out_of_pocket_max: number;
  out_of_pocket_met: number;
  plan_status: 'active' | 'inactive';
}

export default function DentalCoverageScreen({ navigation }: MainStackScreenProps<'DentalCoverage'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [primaryDentist, setPrimaryDentist] = useState<PrimaryDentist | null>(null);
  const [benefits, setBenefits] = useState<InsuranceBenefit | null>(null);
  const [healthScore] = useState(90); // Placeholder for dental health score

  useEffect(() => {
    if (auth.user) {
      fetchDentalData();
    }
  }, [auth.user]);

  const fetchDentalData = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      // Fetch primary dentist
      const { data: providerData } = await supabase
        .from('user_providers')
        .select(`
          provider_id,
          healthcare_providers (
            id,
            name,
            specialty,
            address,
            phone
          )
        `)
        .eq('user_id', auth.user.id)
        .eq('provider_type', 'dentist')
        .eq('is_active', true)
        .single();

      if (providerData?.healthcare_providers) {
        setPrimaryDentist(providerData.healthcare_providers as any);
      }

      // Fetch dental insurance benefits
      const { data: benefitsData } = await supabase
        .from('insurance_benefits')
        .select('*')
        .eq('user_id', auth.user.id)
        .eq('coverage_type', 'dental')
        .single();

      if (benefitsData) {
        setBenefits(benefitsData);
      }
    } catch (error) {
      console.error('Error fetching dental data:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderHealthScore = () => {
    const size = 150;
    const strokeWidth = 12;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const progress = healthScore / 100;
    const strokeDashoffset = circumference - progress * circumference;

    return (
      <Card style={styles.scoreCard}>
        <Card.Content style={{ alignItems: 'center' }}>
          <Text variant="titleMedium" style={{ marginBottom: 16 }}>Dental Health Score</Text>
          <Svg width={size} height={size}>
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={theme.colors.surfaceVariant}
              strokeWidth={strokeWidth}
              fill="none"
            />
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={theme.colors.primary}
              strokeWidth={strokeWidth}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
            <SvgText
              x={size / 2}
              y={size / 2}
              textAnchor="middle"
              dy=".3em"
              fontSize="36"
              fontWeight="bold"
              fill={theme.colors.primary}
            >
              {healthScore}
            </SvgText>
          </Svg>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
            Out of 100
          </Text>
        </Card.Content>
      </Card>
    );
  };

  const renderPrimaryDentist = () => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.cardHeader}>
          <Text variant="titleMedium">Primary Dentist</Text>
          {primaryDentist && (
            <Button mode="text" onPress={() => {/* Navigate to messages */}}>
              Send Message
            </Button>
          )}
        </View>

        {primaryDentist ? (
          <>
            <View style={{ marginTop: 16 }}>
              <Text variant="titleLarge" style={{ fontWeight: '600', color: theme.colors.onSurface }}>
                {primaryDentist.name}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.primary, marginTop: 4 }}>
                {primaryDentist.specialty}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
                {primaryDentist.address}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {primaryDentist.phone}
              </Text>
            </View>

            <View style={styles.providerActions}>
              <Button mode="outlined" style={{ flex: 1 }}>
                Change
              </Button>
              <Button mode="outlined" style={{ flex: 1 }}>
                Remove
              </Button>
            </View>
          </>
        ) : (
          <View style={{ marginTop: 16 }}>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 16 }}>
              You haven't designated a primary dentist yet
            </Text>
            <Button mode="contained" onPress={() => navigation.navigate('ProviderSearch')}>
              Find a Dentist
            </Button>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  const renderBenefits = () => (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={{ marginBottom: 16 }}>Dental Insurance Benefits</Text>

        {benefits ? (
          <>
            <View style={styles.benefitRow}>
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Plan Status
                </Text>
                <Text variant="titleSmall" style={{ color: benefits.plan_status === 'active' ? '#10B981' : '#EF4444', marginTop: 4 }}>
                  {benefits.plan_status.charAt(0).toUpperCase() + benefits.plan_status.slice(1)}
                </Text>
              </View>
            </View>

            <Divider style={{ marginVertical: 16 }} />

            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text variant="bodyMedium" style={{ fontWeight: '600' }}>Annual Deductible</Text>
                <Text variant="bodyMedium" style={{ fontWeight: '600' }}>
                  ${benefits.deductible_met.toLocaleString()} / ${benefits.deductible.toLocaleString()}
                </Text>
              </View>
              <ProgressBar
                progress={benefits.deductible_met / benefits.deductible}
                color={theme.colors.primary}
                style={{ marginTop: 8, height: 8, borderRadius: 4 }}
              />
            </View>

            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text variant="bodyMedium" style={{ fontWeight: '600' }}>Out-of-Pocket Maximum</Text>
                <Text variant="bodyMedium" style={{ fontWeight: '600' }}>
                  ${benefits.out_of_pocket_met.toLocaleString()} / ${benefits.out_of_pocket_max.toLocaleString()}
                </Text>
              </View>
              <ProgressBar
                progress={benefits.out_of_pocket_met / benefits.out_of_pocket_max}
                color={theme.colors.secondary}
                style={{ marginTop: 8, height: 8, borderRadius: 4 }}
              />
            </View>

            <Button mode="text" style={{ marginTop: 16 }}>
              View Full Policy
            </Button>
          </>
        ) : (
          <View>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 16 }}>
              No dental insurance benefits on file
            </Text>
            <Button mode="contained">
              Upload Policy
            </Button>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  const renderDentalRecords = () => (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={{ marginBottom: 16 }}>Dental Records</Text>

        <List.Item
          title="Dental Visits"
          description="Cleaning and checkup history"
          left={() => <List.Icon icon="tooth" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {/* Navigate to dental visits */}}
        />
        <Divider />
        <List.Item
          title="X-Rays"
          description="Dental imaging records"
          left={() => <List.Icon icon="image" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {/* Navigate to x-rays */}}
        />
        <Divider />
        <List.Item
          title="Procedures"
          description="Dental treatment history"
          left={() => <List.Icon icon="medical-bag" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {/* Navigate to procedures */}}
        />
        <Divider />
        <List.Item
          title="All Records"
          description="View complete health vault"
          left={() => <List.Icon icon="folder-open" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => navigation.navigate('HealthRecords')}
        />
      </Card.Content>
    </Card>
  );

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading dental coverage...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        {renderHealthScore()}
        {renderPrimaryDentist()}
        {renderBenefits()}
        {renderDentalRecords()}
      </View>
    </ScrollView>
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
  content: {
    padding: 16,
  },
  scoreCard: {
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  providerActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  benefitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressSection: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
