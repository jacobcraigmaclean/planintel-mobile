import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import { ProgressChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

interface ProgressRingCardProps {
  title: string;
  data: {
    labels: string[];
    data: number[];
  };
  height?: number;
}

export default function ProgressRingCard({
  title,
  data,
  height = 220,
}: ProgressRingCardProps) {
  const theme = useTheme();

  const chartConfig = {
    backgroundColor: theme.colors.surface,
    backgroundGradientFrom: theme.colors.surface,
    backgroundGradientTo: theme.colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1, index = 0) => {
      const colors = [
        `rgba(59, 130, 246, ${opacity})`,   // Blue
        `rgba(16, 185, 129, ${opacity})`,   // Green
        `rgba(245, 158, 11, ${opacity})`,   // Orange
        `rgba(239, 68, 68, ${opacity})`,    // Red
      ];
      return colors[index % colors.length];
    },
    labelColor: (opacity = 1) => theme.dark
      ? `rgba(255, 255, 255, ${opacity})`
      : `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
  };

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={[styles.title, { color: theme.colors.onSurface }]}>
          {title}
        </Text>
        <View style={styles.chartContainer}>
          <ProgressChart
            data={data}
            width={screenWidth - 64}
            height={height}
            chartConfig={chartConfig}
            strokeWidth={16}
            radius={32}
            hideLegend={false}
            style={styles.chart}
          />
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  title: {
    fontWeight: '600',
    marginBottom: 16,
  },
  chartContainer: {
    alignItems: 'center',
  },
  chart: {
    borderRadius: 16,
  },
});
