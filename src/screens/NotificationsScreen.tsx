import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, useTheme, List, Chip, SegmentedButtons } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

interface Notification {
  id: string;
  type: 'appointment' | 'medication' | 'lab' | 'message' | 'insurance';
  title: string;
  description: string;
  time: string;
  read: boolean;
}

export default function NotificationsScreen({ navigation }: MainStackScreenProps<'Notifications'>) {
  const theme = useTheme();
  const [filter, setFilter] = useState('all');

  const notifications: Notification[] = [
    { id: '1', type: 'lab', title: 'Lab Results Available', description: 'Your Complete Blood Count results are ready to view', time: '2 hours ago', read: false },
    { id: '2', type: 'appointment', title: 'Upcoming Appointment', description: 'Dr. Rodriguez tomorrow at 2:30 PM', time: '1 day ago', read: false },
    { id: '3', type: 'medication', title: 'Refill Reminder', description: 'Lisinopril prescription needs refill in 5 days', time: '2 days ago', read: false },
    { id: '4', type: 'message', title: 'New Message', description: 'Dr. Johnson replied to your message', time: '3 days ago', read: true },
    { id: '5', type: 'insurance', title: 'Insurance Update', description: 'Your deductible has been updated', time: '1 week ago', read: true },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'appointment': return 'calendar';
      case 'medication': return 'pill';
      case 'lab': return 'test-tube';
      case 'message': return 'message';
      case 'insurance': return 'shield';
      default: return 'bell';
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'appointment': return theme.colors.primary;
      case 'medication': return '#8B5CF6';
      case 'lab': return '#10B981';
      case 'message': return '#06B6D4';
      case 'insurance': return '#F59E0B';
      default: return theme.colors.onSurfaceVariant;
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <Card style={[styles.notificationCard, !item.read && styles.unread]}>
      <Card.Content>
        <View style={styles.notificationContent}>
          <View style={[styles.iconContainer, { backgroundColor: `${getColor(item.type)}20` }]}>
            <List.Icon icon={getIcon(item.type)} color={getColor(item.type)} size={24} style={{ margin: 0 }} />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              {item.title}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
              {item.description}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
              {item.time}
            </Text>
          </View>
          {!item.read && <View style={styles.unreadDot} />}
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <SegmentedButtons
          value={filter}
          onValueChange={setFilter}
          buttons={[
            { value: 'all', label: 'All' },
            { value: 'unread', label: 'Unread' },
          ]}
        />
      </View>

      <FlatList
        data={notifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
  },
  list: {
    padding: 16,
    paddingTop: 0,
  },
  notificationCard: {
    marginBottom: 12,
  },
  unread: {
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
    marginLeft: 8,
  },
});
