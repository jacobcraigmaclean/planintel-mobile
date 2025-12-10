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

interface PrimaryEyeDoctor {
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

export default function VisionCoverageScreen({ navigation }: MainStackScreenProps<'VisionCoverage'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [primaryEyeDoctor, setPrimaryEyeDoctor] = useState<PrimaryEyeDoctor | null>(null);
  const [benefits, setBenefits] = useState<InsuranceBenefit | null>(null);
  const [healthScore] = useState(92);

  useEffect(() => {
    if (auth.user) {
      fetchVisionData();
    }
  }, [auth.user]);

  const fetchVisionData = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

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
        .eq('provider_type', 'eye_doctor')
        .eq('is_active', true)
        .single();

      if (providerData?.healthcare_providers) {
        setPrimaryEyeDoctor(providerData.healthcare_providers as any);
      }

      const { data: benefitsData } = await supabase
        .from('insurance_benefits')
        .select('*')
        .eq('user_id', auth.user.id)
        .eq('coverage_type', 'vision')
        .single();

      if (benefitsData) {
        setBenefits(benefitsData);
      }
    } catch (error) {
      console.error('Error fetching vision data:', error);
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
          <Text variant="titleMedium" style={{ marginBottom: 16 }}>Vision Health Score</Text>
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

  const renderPrimaryEyeDoctor = () => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.cardHeader}>
          <Text variant="titleMedium">Primary Eye Doctor</Text>
          {primaryEyeDoctor && (
            <Button mode="text" onPress={() => {/* Navigate to messages */}}>
              Send Message
            </Button>
          )}
        </View>

        {primaryEyeDoctor ? (
          <>
            <View style={{ marginTop: 16 }}>
              <Text variant="titleLarge" style={{ fontWeight: '600', color: theme.colors.onSurface }}>
                {primaryEyeDoctor.name}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.primary, marginTop: 4 }}>
                {primaryEyeDoctor.specialty}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
                {primaryEyeDoctor.address}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {primaryEyeDoctor.phone}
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
              You haven't designated a primary eye doctor yet
            </Text>
            <Button mode="contained" onPress={() => navigation.navigate('ProviderSearch')}>
              Find an Eye Doctor
            </Button>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  const renderBenefits = () => (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={{ marginBottom: 16 }}>Vision Insurance Benefits</Text>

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
              No vision insurance benefits on file
            </Text>
            <Button mode="contained">
              Upload Policy
            </Button>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  const renderVisionRecords = () => (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={{ marginBottom: 16 }}>Vision Records</Text>

        <List.Item
          title="Eye Exams"
          description="Exam history and results"
          left={() => <List.Icon icon="eye" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {/* Navigate to eye exams */}}
        />
        <Divider />
        <List.Item
          title="Prescriptions"
          description="Glasses and contact lens prescriptions"
          left={() => <List.Icon icon="glasses" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {/* Navigate to prescriptions */}}
        />
        <Divider />
        <List.Item
          title="Order Contacts"
          description="Reorder contact lenses"
          left={() => <List.Icon icon="shopping" color={theme.colors.primary} />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {/* Navigate to order contacts */}}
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
          Loading vision coverage...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        {renderHealthScore()}
        {renderPrimaryEyeDoctor()}
        {renderBenefits()}
        {renderVisionRecords()}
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
