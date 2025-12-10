import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Button, FAB, Chip } from 'react-native-paper';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

const screenWidth = Dimensions.get('window').width;

interface VitalReading {
  id: string;
  type: 'blood_pressure' | 'heart_rate' | 'weight' | 'temperature' | 'blood_glucose' | 'oxygen_saturation';
  value: number;
  systolic?: number;
  diastolic?: number;
  unit: string;
  recorded_at: string;
  notes?: string;
}

interface VitalSummary {
  type: string;
  label: string;
  icon: string;
  latest?: VitalReading;
  average?: number;
  trend?: 'up' | 'down' | 'stable';
  unit: string;
}

export default function VitalsScreen({ navigation }: HealthStackScreenProps<'Vitals'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [vitals, setVitals] = useState<VitalSummary[]>([]);
  const [selectedVital, setSelectedVital] = useState<string>('blood_pressure');

  useEffect(() => {
    if (auth.user) {
      fetchVitals();
    }
  }, [auth.user]);

  const fetchVitals = async () => {
    try {
      setLoading(true);

      // Mock data for now - in production, fetch from Supabase
      const mockVitals: VitalSummary[] = [
        {
          type: 'blood_pressure',
          label: 'Blood Pressure',
          icon: 'heart-pulse',
          latest: {
            id: '1',
            type: 'blood_pressure',
            value: 120,
            systolic: 120,
            diastolic: 80,
            unit: 'mmHg',
            recorded_at: new Date().toISOString(),
          },
          average: 118,
          trend: 'stable',
          unit: 'mmHg',
        },
        {
          type: 'heart_rate',
          label: 'Heart Rate',
          icon: 'heart',
          latest: {
            id: '2',
            type: 'heart_rate',
            value: 72,
            unit: 'bpm',
            recorded_at: new Date().toISOString(),
          },
          average: 74,
          trend: 'down',
          unit: 'bpm',
        },
        {
          type: 'weight',
          label: 'Weight',
          icon: 'weight',
          latest: {
            id: '3',
            type: 'weight',
            value: 165,
            unit: 'lbs',
            recorded_at: new Date().toISOString(),
          },
          average: 167,
          trend: 'down',
          unit: 'lbs',
        },
        {
          type: 'temperature',
          label: 'Temperature',
          icon: 'thermometer',
          latest: {
            id: '4',
            type: 'temperature',
            value: 98.6,
            unit: '°F',
            recorded_at: new Date().toISOString(),
          },
          average: 98.5,
          trend: 'stable',
          unit: '°F',
        },
        {
          type: 'blood_glucose',
          label: 'Blood Glucose',
          icon: 'water',
          latest: {
            id: '5',
            type: 'blood_glucose',
            value: 95,
            unit: 'mg/dL',
            recorded_at: new Date().toISOString(),
          },
          average: 92,
          trend: 'up',
          unit: 'mg/dL',
        },
        {
          type: 'oxygen_saturation',
          label: 'Oxygen Saturation',
          icon: 'lungs',
          latest: {
            id: '6',
            type: 'oxygen_saturation',
            value: 98,
            unit: '%',
            recorded_at: new Date().toISOString(),
          },
          average: 98,
          trend: 'stable',
          unit: '%',
        },
      ];

      setVitals(mockVitals);
    } catch (error) {
      console.error('Error fetching vitals:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const getTrendIcon = (trend?: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return 'trending-up';
      case 'down':
        return 'trending-down';
      case 'stable':
        return 'trending-neutral';
      default:
        return 'minus';
    }
  };

  const getTrendColor = (trend?: 'up' | 'down' | 'stable', type?: string) => {
    // For weight, down is good; for BP and glucose, stable is good
    if (type === 'weight' && trend === 'down') return '#10B981';
    if (trend === 'stable') return theme.colors.primary;
    if (trend === 'up') return '#F59E0B';
    if (trend === 'down') return '#10B981';
    return theme.colors.onSurfaceVariant;
  };

  const getChartData = () => {
    // Mock data for the selected vital
    return {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          data: selectedVital === 'blood_pressure'
            ? [118, 122, 120, 119, 121, 120, 120]
            : selectedVital === 'heart_rate'
            ? [75, 73, 72, 74, 72, 71, 72]
            : selectedVital === 'weight'
            ? [168, 167, 166, 166, 165, 165, 165]
            : [98.5, 98.6, 98.4, 98.6, 98.5, 98.6, 98.6],
        },
      ],
    };
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading your vitals...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Vital Signs Grid */}
        <View style={styles.vitalsGrid}>
          {vitals.map((vital) => (
            <Card
              key={vital.type}
              style={[
                styles.vitalCard,
                selectedVital === vital.type && { borderColor: theme.colors.primary, borderWidth: 2 },
              ]}
              onPress={() => setSelectedVital(vital.type)}
            >
              <Card.Content style={styles.vitalCardContent}>
                <List.Icon icon={vital.icon} color={theme.colors.primary} style={styles.vitalIcon} />
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center' }}>
                  {vital.label}
                </Text>
                {vital.latest && (
                  <>
                    <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold', textAlign: 'center', marginTop: 4 }}>
                      {vital.type === 'blood_pressure'
                        ? `${vital.latest.systolic}/${vital.latest.diastolic}`
                        : vital.latest.value}
                    </Text>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center' }}>
                      {vital.unit}
                    </Text>
                    {vital.trend && (
                      <List.Icon
                        icon={getTrendIcon(vital.trend)}
                        color={getTrendColor(vital.trend, vital.type)}
                        style={styles.trendIcon}
                      />
                    )}
                  </>
                )}
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* Chart Card */}
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
              {vitals.find(v => v.type === selectedVital)?.label} Trend
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 16 }}>
              Last 7 days
            </Text>

            <LineChart
              data={getChartData()}
              width={screenWidth - 64}
              height={220}
              chartConfig={{
                backgroundColor: theme.colors.surface,
                backgroundGradientFrom: theme.colors.surface,
                backgroundGradientTo: theme.colors.surface,
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(98, 0, 238, ${opacity})`,
                labelColor: (opacity = 1) => theme.colors.onSurfaceVariant,
                style: {
                  borderRadius: 16,
                },
                propsForDots: {
                  r: '6',
                  strokeWidth: '2',
                  stroke: theme.colors.primary,
                },
              }}
              bezier
              style={styles.chart}
            />

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Average
                </Text>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {vitals.find(v => v.type === selectedVital)?.average}
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Latest
                </Text>
                <Text variant="titleMedium" style={{ color: theme.colors.primary, fontWeight: '600' }}>
                  {selectedVital === 'blood_pressure'
                    ? `${vitals.find(v => v.type === selectedVital)?.latest?.systolic}/${vitals.find(v => v.type === selectedVital)?.latest?.diastolic}`
                    : vitals.find(v => v.type === selectedVital)?.latest?.value}
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Trend
                </Text>
                <List.Icon
                  icon={getTrendIcon(vitals.find(v => v.type === selectedVital)?.trend)}
                  color={getTrendColor(vitals.find(v => v.type === selectedVital)?.trend, selectedVital)}
                  style={{ margin: 0 }}
                />
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Recent Readings */}
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
              Recent Readings
            </Text>

            {vitals.slice(0, 3).map((vital) => (
              vital.latest && (
                <List.Item
                  key={vital.type}
                  title={vital.label}
                  description={formatDate(vital.latest.recorded_at)}
                  left={() => <List.Icon icon={vital.icon} color={theme.colors.primary} />}
                  right={() => (
                    <View style={styles.readingValue}>
                      <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                        {vital.type === 'blood_pressure'
                          ? `${vital.latest.systolic}/${vital.latest.diastolic}`
                          : vital.latest.value}
                      </Text>
                      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                        {vital.unit}
                      </Text>
                    </View>
                  )}
                  style={styles.listItem}
                />
              )
            ))}

            <Button
              mode="outlined"
              icon="history"
              onPress={() => {}}
              style={styles.button}
              contentStyle={styles.buttonContent}
            >
              View All History
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>

      <FAB
        icon="plus"
        label="Add Reading"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('AddVital')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 80,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  vitalCard: {
    width: '48%',
    minHeight: 140,
  },
  vitalCardContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  vitalIcon: {
    margin: 0,
    marginBottom: 4,
  },
  trendIcon: {
    margin: 0,
    marginTop: 4,
  },
  card: {
    marginBottom: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  statItem: {
    alignItems: 'center',
  },
  listItem: {
    paddingHorizontal: 0,
    paddingVertical: 4,
  },
  readingValue: {
    alignItems: 'flex-end',
  },
  button: {
    marginTop: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
