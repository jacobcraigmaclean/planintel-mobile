import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  Button,
  TextInput,
  Divider,
  List,
  Chip,
  SegmentedButtons,
} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';

interface CostEstimate {
  procedure: string;
  providerType: string;
  averageCost: number;
  yourEstimatedCost: number;
  insuranceCovers: number;
  yourResponsibility: number;
}

export default function CostEstimatesScreen({
  navigation,
}: MainStackScreenProps<'CostEstimates'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [selectedProviderType, setSelectedProviderType] = useState('all');
  const [selectedProcedure, setSelectedProcedure] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [estimate, setEstimate] = useState<CostEstimate | null>(null);
  const [calculating, setCalculating] = useState(false);

  const providerTypes = [
    { value: 'all', label: 'All' },
    { value: 'doctor', label: 'Doctor Visit' },
    { value: 'specialist', label: 'Specialist' },
    { value: 'hospital', label: 'Hospital' },
    { value: 'imaging', label: 'Imaging' },
    { value: 'lab', label: 'Lab Work' },
  ];

  const commonProcedures = [
    'Primary Care Visit',
    'Specialist Consultation',
    'Emergency Room Visit',
    'X-Ray',
    'MRI',
    'CT Scan',
    'Blood Work',
    'Physical Therapy Session',
    'Urgent Care Visit',
    'Telehealth Visit',
  ];

  const handleCalculateEstimate = async () => {
    if (!selectedProcedure || !zipCode) {
      return;
    }

    setCalculating(true);

    try {
      // TODO: Integrate with actual cost estimation API
      // For now, simulating with mock data
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const mockEstimate: CostEstimate = {
        procedure: selectedProcedure,
        providerType: selectedProviderType,
        averageCost: 250,
        yourEstimatedCost: 200,
        insuranceCovers: 160,
        yourResponsibility: 40,
      };

      setEstimate(mockEstimate);
    } catch (error) {
      console.error('Error calculating estimate:', error);
    } finally {
      setCalculating(false);
    }
  };

  const renderEstimateResult = () => {
    if (!estimate) return null;

    return (
      <Card style={styles.resultCard}>
        <Card.Content>
          <View style={styles.resultHeader}>
            <Text variant="titleLarge" style={{ fontWeight: '600' }}>
              Cost Estimate
            </Text>
            <Chip mode="flat" style={{ backgroundColor: theme.colors.primaryContainer }}>
              {estimate.providerType}
            </Chip>
          </View>

          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
            {estimate.procedure}
          </Text>

          <Divider style={{ marginVertical: 16 }} />

          <View style={styles.costSection}>
            <View style={styles.costRow}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                Average Cost in Your Area
              </Text>
              <Text variant="titleLarge" style={{ fontWeight: '600' }}>
                ${estimate.averageCost.toLocaleString()}
              </Text>
            </View>

            <View style={styles.costRow}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                Your Estimated Cost
              </Text>
              <Text variant="headlineSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                ${estimate.yourEstimatedCost.toLocaleString()}
              </Text>
            </View>
          </View>

          <Divider style={{ marginVertical: 16 }} />

          <View style={styles.breakdown}>
            <Text variant="titleMedium" style={{ fontWeight: '600', marginBottom: 12 }}>
              Cost Breakdown
            </Text>

            <View style={styles.breakdownRow}>
              <View style={styles.breakdownLabel}>
                <View style={[styles.colorDot, { backgroundColor: '#10B981' }]} />
                <Text variant="bodyMedium">Insurance Covers</Text>
              </View>
              <Text variant="titleMedium" style={{ color: '#10B981', fontWeight: '600' }}>
                ${estimate.insuranceCovers.toLocaleString()}
              </Text>
            </View>

            <View style={styles.breakdownRow}>
              <View style={styles.breakdownLabel}>
                <View style={[styles.colorDot, { backgroundColor: '#F59E0B' }]} />
                <Text variant="bodyMedium">Your Responsibility</Text>
              </View>
              <Text variant="titleMedium" style={{ color: '#F59E0B', fontWeight: '600' }}>
                ${estimate.yourResponsibility.toLocaleString()}
              </Text>
            </View>
          </View>

          <Button mode="contained" style={{ marginTop: 16 }}>
            Find Providers
          </Button>
        </Card.Content>
      </Card>
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleLarge" style={{ fontWeight: '600', marginBottom: 8 }}>
              Estimate Healthcare Costs
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 24 }}>
              Get an estimate of healthcare costs in your area based on your insurance coverage
            </Text>

            <Text variant="titleSmall" style={{ marginBottom: 12, fontWeight: '600' }}>
              Provider Type
            </Text>
            <SegmentedButtons
              value={selectedProviderType}
              onValueChange={setSelectedProviderType}
              buttons={providerTypes.slice(0, 3)}
              style={{ marginBottom: 16 }}
            />

            <Text variant="titleSmall" style={{ marginBottom: 12, fontWeight: '600' }}>
              Select Procedure
            </Text>
            <View style={styles.procedureList}>
              {commonProcedures.map((procedure) => (
                <Chip
                  key={procedure}
                  selected={selectedProcedure === procedure}
                  onPress={() => setSelectedProcedure(procedure)}
                  style={styles.procedureChip}
                >
                  {procedure}
                </Chip>
              ))}
            </View>

            <TextInput
              label="ZIP Code"
              value={zipCode}
              onChangeText={setZipCode}
              mode="outlined"
              keyboardType="number-pad"
              maxLength={5}
              style={{ marginTop: 16 }}
            />

            <Button
              mode="contained"
              onPress={handleCalculateEstimate}
              loading={calculating}
              disabled={!selectedProcedure || !zipCode || calculating}
              style={{ marginTop: 24 }}
            >
              Calculate Estimate
            </Button>
          </Card.Content>
        </Card>

        {renderEstimateResult()}

        <Card style={styles.infoCard}>
          <Card.Content>
            <List.Item
              title="How Estimates Work"
              description="Cost estimates are based on average costs in your area and your insurance plan details"
              left={() => <List.Icon icon="information" color={theme.colors.primary} />}
            />
            <Divider />
            <List.Item
              title="Actual Costs May Vary"
              description="Final costs depend on your provider, specific treatment, and insurance coverage"
              left={() => <List.Icon icon="alert-circle" color={theme.colors.secondary} />}
            />
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  procedureList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  procedureChip: {
    marginRight: 0,
    marginBottom: 0,
  },
  resultCard: {
    marginBottom: 16,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  costSection: {
    gap: 16,
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  breakdown: {
    marginTop: 0,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  breakdownLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  infoCard: {
    marginBottom: 16,
  },
});
