import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, ProgressBar, List, Button, FAB, Chip } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

export default function HealthGoalsScreen({ navigation }: MainStackScreenProps<'HealthGoals'>) {
  const theme = useTheme();

  const goals = [
    {
      id: '1',
      title: 'Weight Loss',
      target: '180 lbs',
      current: '195 lbs',
      startValue: 205,
      currentValue: 195,
      targetValue: 180,
      unit: 'lbs',
      progress: 0.4,
      deadline: '2024-06-30',
      category: 'weight',
      status: 'in_progress',
    },
    {
      id: '2',
      title: 'Daily Steps',
      target: '10,000 steps',
      current: '7,500 steps',
      currentValue: 7500,
      targetValue: 10000,
      unit: 'steps',
      progress: 0.75,
      deadline: 'Daily',
      category: 'activity',
      status: 'in_progress',
    },
    {
      id: '3',
      title: 'Blood Pressure',
      target: '<120/80 mmHg',
      current: '128/82 mmHg',
      progress: 0.65,
      deadline: '2024-04-30',
      category: 'vitals',
      status: 'in_progress',
    },
    {
      id: '4',
      title: 'Exercise Weekly',
      target: '5 days/week',
      current: '3 days/week',
      currentValue: 3,
      targetValue: 5,
      unit: 'days',
      progress: 0.6,
      deadline: 'Weekly',
      category: 'activity',
      status: 'in_progress',
    },
    {
      id: '5',
      title: 'Cholesterol',
      target: '<200 mg/dL',
      current: '185 mg/dL',
      progress: 1.0,
      deadline: '2024-03-15',
      category: 'vitals',
      status: 'achieved',
    },
  ];

  const milestones = [
    { id: '1', title: 'Lost 5 lbs', date: '2024-01-20', icon: 'trophy' },
    { id: '2', title: '10,000 steps - 7 days in a row', date: '2024-01-15', icon: 'trophy' },
    { id: '3', title: 'Blood pressure in normal range', date: '2024-02-10', icon: 'trophy' },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'weight':
        return '#8B5CF6';
      case 'activity':
        return '#10B981';
      case 'vitals':
        return '#3B82F6';
      default:
        return theme.colors.primary;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'weight':
        return 'scale-bathroom';
      case 'activity':
        return 'run';
      case 'vitals':
        return 'heart-pulse';
      default:
        return 'target';
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Header Card */}
      <Card style={styles.headerCard}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
            Your Health Goals
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Track your progress and celebrate your achievements
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text variant="headlineSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                {goals.filter(g => g.status === 'in_progress').length}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Active
              </Text>
            </View>
            <View style={styles.stat}>
              <Text variant="headlineSmall" style={{ color: '#10B981', fontWeight: 'bold' }}>
                {goals.filter(g => g.status === 'achieved').length}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Achieved
              </Text>
            </View>
            <View style={styles.stat}>
              <Text variant="headlineSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                {milestones.length}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Milestones
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Active Goals */}
      <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
        Active Goals
      </Text>

      {goals.filter(g => g.status === 'in_progress').map((goal) => (
        <Card key={goal.id} style={styles.card}>
          <Card.Content>
            <View style={styles.goalHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <List.Icon
                  icon={getCategoryIcon(goal.category)}
                  color={getCategoryColor(goal.category)}
                  size={32}
                />
                <View style={{ flex: 1 }}>
                  <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    {goal.title}
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                    Target: {goal.deadline}
                  </Text>
                </View>
              </View>
              <Chip
                style={{ backgroundColor: `${getCategoryColor(goal.category)}20` }}
                textStyle={{ color: getCategoryColor(goal.category), fontSize: 10, fontWeight: '600' }}
              >
                {Math.round(goal.progress * 100)}%
              </Chip>
            </View>

            <View style={styles.progressSection}>
              <View style={styles.progressLabels}>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {goal.current}
                </Text>
                <Text variant="bodyMedium" style={{ color: getCategoryColor(goal.category), fontWeight: '600' }}>
                  {goal.target}
                </Text>
              </View>
              <ProgressBar
                progress={goal.progress}
                color={getCategoryColor(goal.category)}
                style={{ height: 8, borderRadius: 4 }}
              />
              {goal.currentValue && goal.targetValue && (
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  {goal.targetValue - goal.currentValue} {goal.unit} to go
                </Text>
              )}
            </View>

            <View style={styles.actionButtons}>
              <Button
                mode="outlined"
                onPress={() => {}}
                style={{ flex: 1, marginRight: 8 }}
                icon="chart-line"
              >
                View Progress
              </Button>
              <Button
                mode="contained"
                onPress={() => {}}
                style={{ flex: 1 }}
                icon="plus"
              >
                Log Update
              </Button>
            </View>
          </Card.Content>
        </Card>
      ))}

      {/* Achieved Goals */}
      {goals.filter(g => g.status === 'achieved').length > 0 && (
        <>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12, marginTop: 8 }}>
            Achieved Goals
          </Text>

          {goals.filter(g => g.status === 'achieved').map((goal) => (
            <Card key={goal.id} style={[styles.card, { backgroundColor: '#10B98110' }]}>
              <Card.Content>
                <View style={styles.goalHeader}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                    <List.Icon
                      icon="check-circle"
                      color="#10B981"
                      size={32}
                    />
                    <View style={{ flex: 1 }}>
                      <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                        {goal.title}
                      </Text>
                      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                        Target: {goal.target}
                      </Text>
                    </View>
                  </View>
                  <Chip
                    style={{ backgroundColor: '#10B98120' }}
                    textStyle={{ color: '#10B981', fontSize: 10, fontWeight: '600' }}
                  >
                    ACHIEVED
                  </Chip>
                </View>
              </Card.Content>
            </Card>
          ))}
        </>
      )}

      {/* Milestones */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 16 }}>
            Recent Milestones
          </Text>

          {milestones.map((milestone) => (
            <View key={milestone.id} style={styles.milestoneItem}>
              <List.Icon icon={milestone.icon} color="#F59E0B" size={24} />
              <View style={{ flex: 1 }}>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {milestone.title}
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                  {new Date(milestone.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </Text>
              </View>
            </View>
          ))}
        </Card.Content>
      </Card>

      {/* Motivation Card */}
      <Card style={[styles.card, { backgroundColor: theme.colors.primaryContainer }]}>
        <Card.Content>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <List.Icon icon="lightbulb-on" color={theme.colors.primary} size={32} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text variant="titleSmall" style={{ color: theme.colors.primary, fontWeight: '600' }}>
                Keep Going!
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurface, marginTop: 4 }}>
                You're making great progress on your health journey. Small steps lead to big results!
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <FAB
        icon="plus"
        label="New Goal"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => {}}
      />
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
    paddingBottom: 80,
  },
  headerCard: {
    marginBottom: 24,
    backgroundColor: '#F3F4F6',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  stat: {
    alignItems: 'center',
  },
  card: {
    marginBottom: 16,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  progressSection: {
    marginBottom: 16,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 8,
  },
  milestoneItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
