import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, useTheme, List, Avatar, Chip } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

interface Conversation {
  id: string;
  provider: string;
  specialty: string;
  lastMessage: string;
  time: string;
  unread: boolean;
}

export default function MessagesScreen({ navigation }: MainStackScreenProps<'Messages'>) {
  const theme = useTheme();

  const conversations: Conversation[] = [
    { id: '1', provider: 'Dr. Sarah Johnson', specialty: 'Primary Care', lastMessage: 'Your test results look good. No action needed.', time: '2 hours ago', unread: true },
    { id: '2', provider: 'Dr. Emily Rodriguez', specialty: 'Dermatologist', lastMessage: 'See you at your appointment tomorrow!', time: '1 day ago', unread: false },
    { id: '3', provider: 'Dr. Michael Chen', specialty: 'Cardiologist', lastMessage: 'Please continue taking your medication as prescribed.', time: '3 days ago', unread: false },
  ];

  const renderConversation = ({ item }: { item: Conversation }) => (
    <Card
      style={styles.conversationCard}
      onPress={() => navigation.navigate('MessageThread', { conversationId: item.id })}
    >
      <Card.Content>
        <View style={styles.conversationContent}>
          <Avatar.Icon size={48} icon="doctor" style={{ backgroundColor: theme.colors.primary }} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <View style={styles.header}>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '600', flex: 1 }}>
                {item.provider}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {item.time}
              </Text>
            </View>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
              {item.specialty}
            </Text>
            <Text
              variant="bodyMedium"
              style={{ color: item.unread ? theme.colors.onSurface : theme.colors.onSurfaceVariant, marginTop: 8, fontWeight: item.unread ? '600' : 'normal' }}
              numberOfLines={1}
            >
              {item.lastMessage}
            </Text>
          </View>
          {item.unread && <View style={styles.unreadDot} />}
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={conversations}
        renderItem={renderConversation}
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
  list: {
    padding: 16,
  },
  conversationCard: {
    marginBottom: 12,
  },
  conversationContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#3B82F6',
    marginLeft: 8,
  },
});
