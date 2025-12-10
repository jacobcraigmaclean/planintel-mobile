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
  SegmentedButtons,
  ProgressBar,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';
import { Svg, Circle, Text as SvgText } from 'react-native-svg';

interface PrimaryCareProvider {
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

export default function MedicalCoverageScreen({ navigation }: MainStackScreenProps<'MedicalCoverage'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [primaryProvider, setPrimaryProvider] = useState<PrimaryCareProvider | null>(null);
  const [benefits, setBenefits] = useState<InsuranceBenefit | null>(null);
  const [selectedTab, setSelectedTab] = useState('overview');
  const [healthScore] = useState(85); // Placeholder - will be calculated from actual data

  useEffect(() => {
    if (auth.user) {
      fetchMedicalData();
    }
  }, [auth.user]);

  const fetchMedicalData = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      // Fetch primary care provider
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
        .eq('provider_type', 'primary_care')
        .eq('is_active', true)
        .single();

      if (providerData?.healthcare_providers) {
        setPrimaryProvider(providerData.healthcare_providers as any);
      }

      // Fetch insurance benefits
      const { data: benefitsData } = await supabase
        .from('insurance_benefits')
        .select('*')
        .eq('user_id', auth.user.id)
        .eq('coverage_type', 'medical')
        .single();

      if (benefitsData) {
        setBenefits(benefitsData);
      }
    } catch (error) {
      console.error('Error fetching medical data:', error);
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
          <Text variant="titleMedium" style={{ marginBottom: 16 }}>Health Score</Text>
          <Svg width={size} height={size}>
            {/* Background circle */}
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={theme.colors.surfaceVariant}
              strokeWidth={strokeWidth}
              fill="none"
            />
            {/* Progress circle */}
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
            {/* Score text */}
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

  const renderPrimaryProvider = () => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.cardHeader}>
          <Text variant="titleMedium">Primary Care Provider</Text>
          {primaryProvider && (
            <Button mode="text" onPress={() => {/* Navigate to messages */}}>
              Send Message
            </Button>
          )}
        </View>

        {primaryProvider ? (
          <>
            <View style={{ marginTop: 16 }}>
              <Text variant="titleLarge" style={{ fontWeight: '600', color: theme.colors.onSurface }}>
                {primaryProvider.name}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.primary, marginTop: 4 }}>
                {primaryProvider.specialty}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
                {primaryProvider.address}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {primaryProvider.phone}
              </Text>
            </View>

            <View style={styles.providerActions}>
              <Button
                mode="outlined"
                onPress={() => {/* Change provider */}}
                style={{ flex: 1 }}
              >
                Change
              </Button>
              <Button
                mode="outlined"
                onPress={() => {/* Remove provider */}}
                style={{ flex: 1 }}
              >
                Remove
              </Button>
            </View>
          </>
        ) : (
          <View style={{ marginTop: 16 }}>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 16 }}>
              You haven't designated a primary care provider yet
            </Text>
            <Button
              mode="contained"
              onPress={() => navigation.navigate('ProviderSearch')}
            >
              Find a Provider
            </Button>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  const renderBenefits = () => (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={{ marginBottom: 16 }}>Insurance Benefits</Text>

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

            <Button
              mode="text"
              onPress={() => {/* Navigate to policy library */}}
              style={{ marginTop: 16 }}
            >
              View Full Policy
            </Button>
          </>
        ) : (
          <View>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 16 }}>
              No insurance benefits on file
            </Text>
            <Button mode="contained">
              Upload Policy
            </Button>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  const renderHealthRecords = () => (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={{ marginBottom: 16 }}>Health Records</Text>

        <List.Item
          title="Vitals"
          description="Blood pressure, heart rate, etc."
          left={() => <List.Icon icon="heart-pulse" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {/* Navigate to vitals */}}
        />
        <Divider />
        <List.Item
          title="Visit Notes"
          description="Medical visit summaries"
          left={() => <List.Icon icon="file-document" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {/* Navigate to visit notes */}}
        />
        <Divider />
        <List.Item
          title="Imaging"
          description="X-rays, MRIs, CT scans"
          left={() => <List.Icon icon="image" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {/* Navigate to imaging */}}
        />
        <Divider />
        <List.Item
          title="Lab Results"
          description="Blood tests and analysis"
          left={() => <List.Icon icon="test-tube" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {/* Navigate to lab results */}}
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
          Loading medical coverage...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        {renderHealthScore()}
        {renderPrimaryProvider()}
        {renderBenefits()}
        {renderHealthRecords()}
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
