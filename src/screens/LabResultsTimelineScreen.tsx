import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, Card, useTheme, List, Chip, SegmentedButtons, Button } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

const screenWidth = Dimensions.get('window').width;

export default function LabResultsTimelineScreen({ navigation }: MainStackScreenProps<'LabResultsTimeline'>) {
  const theme = useTheme();
  const [selectedMetric, setSelectedMetric] = useState('cholesterol');
  const [timeRange, setTimeRange] = useState('1year');

  const labResults = [
    {
      id: '1',
      date: '2024-02-10',
      type: 'Lipid Panel',
      provider: 'Dr. Sarah Johnson',
      metrics: {
        cholesterol: { value: 185, unit: 'mg/dL', status: 'normal', reference: '<200' },
        ldl: { value: 110, unit: 'mg/dL', status: 'normal', reference: '<100' },
        hdl: { value: 55, unit: 'mg/dL', status: 'normal', reference: '>40' },
        triglycerides: { value: 120, unit: 'mg/dL', status: 'normal', reference: '<150' },
      },
    },
    {
      id: '2',
      date: '2023-11-15',
      type: 'Lipid Panel',
      provider: 'Dr. Sarah Johnson',
      metrics: {
        cholesterol: { value: 195, unit: 'mg/dL', status: 'normal', reference: '<200' },
        ldl: { value: 120, unit: 'mg/dL', status: 'borderline', reference: '<100' },
        hdl: { value: 50, unit: 'mg/dL', status: 'normal', reference: '>40' },
        triglycerides: { value: 135, unit: 'mg/dL', status: 'normal', reference: '<150' },
      },
    },
    {
      id: '3',
      date: '2023-08-20',
      type: 'Lipid Panel',
      provider: 'Dr. Sarah Johnson',
      metrics: {
        cholesterol: { value: 210, unit: 'mg/dL', status: 'high', reference: '<200' },
        ldl: { value: 135, unit: 'mg/dL', status: 'high', reference: '<100' },
        hdl: { value: 48, unit: 'mg/dL', status: 'normal', reference: '>40' },
        triglycerides: { value: 150, unit: 'mg/dL', status: 'borderline', reference: '<150' },
      },
    },
    {
      id: '4',
      date: '2023-05-10',
      type: 'Lipid Panel',
      provider: 'Dr. Michael Chen',
      metrics: {
        cholesterol: { value: 220, unit: 'mg/dL', status: 'high', reference: '<200' },
        ldl: { value: 145, unit: 'mg/dL', status: 'high', reference: '<100' },
        hdl: { value: 45, unit: 'mg/dL', status: 'normal', reference: '>40' },
        triglycerides: { value: 165, unit: 'mg/dL', status: 'high', reference: '<150' },
      },
    },
  ];

  const metrics = [
    { id: 'cholesterol', label: 'Total Cholesterol', color: '#8B5CF6' },
    { id: 'ldl', label: 'LDL (Bad)', color: '#EF4444' },
    { id: 'hdl', label: 'HDL (Good)', color: '#10B981' },
    { id: 'triglycerides', label: 'Triglycerides', color: '#3B82F6' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return '#10B981';
      case 'borderline':
        return '#F59E0B';
      case 'high':
      case 'low':
        return '#EF4444';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const getCurrentMetric = () => {
    return metrics.find(m => m.id === selectedMetric);
  };

  const getMetricData = () => {
    return labResults.map(result => ({
      date: result.date,
      value: result.metrics[selectedMetric as keyof typeof result.metrics]?.value || 0,
      status: result.metrics[selectedMetric as keyof typeof result.metrics]?.status || 'normal',
    })).reverse();
  };

  const currentMetric = getCurrentMetric();
  const metricData = getMetricData();
  const latestResult = labResults[0];
  const latestMetricValue = latestResult.metrics[selectedMetric as keyof typeof latestResult.metrics];

  // Calculate simple trend
  const calculateTrend = () => {
    if (metricData.length < 2) return 'stable';
    const latest = metricData[metricData.length - 1].value;
    const previous = metricData[metricData.length - 2].value;
    const change = ((latest - previous) / previous) * 100;

    if (Math.abs(change) < 5) return 'stable';
    return change > 0 ? 'up' : 'down';
  };

  const trend = calculateTrend();
  const trendIcon = trend === 'up' ? 'trending-up' : trend === 'down' ? 'trending-down' : 'minus';
  const trendColor = trend === 'up' && selectedMetric !== 'hdl' ? '#EF4444' : trend === 'down' && selectedMetric !== 'hdl' ? '#10B981' : '#6B7280';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <Card style={styles.headerCard}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
            Lab Results Timeline
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Track your health metrics over time
          </Text>
        </Card.Content>
      </Card>

      {/* Metric Selector */}
      <Text variant="titleSmall" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
        Select Metric
      </Text>
      <View style={styles.metricChips}>
        {metrics.map((metric) => (
          <Chip
            key={metric.id}
            selected={selectedMetric === metric.id}
            onPress={() => setSelectedMetric(metric.id)}
            style={[
              styles.metricChip,
              selectedMetric === metric.id && { backgroundColor: metric.color },
            ]}
            textStyle={selectedMetric === metric.id ? { color: '#fff', fontWeight: '600' } : {}}
          >
            {metric.label}
          </Chip>
        ))}
      </View>

      {/* Current Value Card */}
      <Card style={[styles.card, { backgroundColor: currentMetric?.color + '20', borderWidth: 2, borderColor: currentMetric?.color }]}>
        <Card.Content>
          <View style={styles.currentValueHeader}>
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Latest Result
              </Text>
              <Text variant="headlineLarge" style={{ color: currentMetric?.color, fontWeight: 'bold', marginTop: 4 }}>
                {latestMetricValue?.value}
                <Text variant="titleMedium"> {latestMetricValue?.unit}</Text>
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                Reference: {latestMetricValue?.reference}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Chip
                style={{ backgroundColor: getStatusColor(latestMetricValue?.status || 'normal') }}
                textStyle={{ color: '#fff', fontSize: 10, fontWeight: '600' }}
              >
                {getStatusLabel(latestMetricValue?.status || 'normal')}
              </Chip>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
                <List.Icon icon={trendIcon} color={trendColor} size={24} style={{ margin: 0 }} />
                <Text variant="bodySmall" style={{ color: trendColor, fontWeight: '600', marginLeft: 4 }}>
                  {trend === 'stable' ? 'Stable' : trend === 'up' ? 'Increasing' : 'Decreasing'}
                </Text>
              </View>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Chart Placeholder */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 16 }}>
            Trend Over Time
          </Text>

          <View style={styles.chartContainer}>
            <View style={styles.chart}>
              {metricData.map((data, index) => {
                const maxValue = Math.max(...metricData.map(d => d.value));
                const height = (data.value / maxValue) * 120;
                const barColor = getStatusColor(data.status);

                return (
                  <View key={index} style={styles.barContainer}>
                    <View style={styles.barWrapper}>
                      <Text variant="bodySmall" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 4 }}>
                        {data.value}
                      </Text>
                      <View
                        style={[
                          styles.bar,
                          {
                            height,
                            backgroundColor: barColor,
                          },
                        ]}
                      />
                    </View>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8, textAlign: 'center' }}>
                      {new Date(data.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>

          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#10B981' }]} />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Normal</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#F59E0B' }]} />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Borderline</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#EF4444' }]} />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>High/Low</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Timeline */}
      <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
        All Results
      </Text>

      {labResults.map((result, index) => (
        <Card key={result.id} style={styles.card}>
          <Card.Content>
            <View style={styles.timelineHeader}>
              <View style={{ flex: 1 }}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {result.type}
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                  {new Date(result.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {result.provider}
                </Text>
              </View>
              {index === 0 && (
                <Chip
                  style={{ backgroundColor: theme.colors.primaryContainer }}
                  textStyle={{ color: theme.colors.primary, fontSize: 10, fontWeight: '600' }}
                >
                  LATEST
                </Chip>
              )}
            </View>

            <View style={styles.metricsGrid}>
              {Object.entries(result.metrics).map(([key, metric]) => (
                <View key={key} style={styles.metricItem}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    {metrics.find(m => m.id === key)?.label}
                  </Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      {metric.value} {metric.unit}
                    </Text>
                    <View
                      style={[
                        styles.statusDot,
                        { backgroundColor: getStatusColor(metric.status), marginLeft: 8 },
                      ]}
                    />
                  </View>
                </View>
              ))}
            </View>

            <Button
              mode="outlined"
              onPress={() => {}}
              style={{ marginTop: 12 }}
              icon="file-document"
            >
              View Full Report
            </Button>
          </Card.Content>
        </Card>
      ))}

      {/* Actions */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Actions
          </Text>

          <Button
            mode="contained"
            onPress={() => {}}
            style={styles.actionButton}
            icon="download"
          >
            Download All Results
          </Button>

          <Button
            mode="outlined"
            onPress={() => {}}
            style={styles.actionButton}
            icon="share-variant"
          >
            Share with Provider
          </Button>

          <Button
            mode="outlined"
            onPress={() => {}}
            style={styles.actionButton}
            icon="calendar-plus"
          >
            Schedule Follow-up
          </Button>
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
    paddingBottom: 32,
  },
  headerCard: {
    marginBottom: 24,
    backgroundColor: '#F3F4F6',
  },
  card: {
    marginBottom: 16,
  },
  metricChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  metricChip: {
    marginBottom: 4,
  },
  currentValueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  chartContainer: {
    marginVertical: 16,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: 160,
    paddingBottom: 8,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  barWrapper: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 140,
  },
  bar: {
    width: 32,
    borderRadius: 4,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  metricItem: {
    width: '48%',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  actionButton: {
    marginBottom: 8,
  },
});
