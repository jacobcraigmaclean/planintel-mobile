import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, Card, useTheme, TextInput, IconButton, Avatar } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'provider';
  time: string;
}

export default function MessageThreadScreen({ navigation, route }: MainStackScreenProps<'MessageThread'>) {
  const { conversationId } = route.params;
  const theme = useTheme();
  const [messageText, setMessageText] = useState('');

  const messages: Message[] = [
    { id: '1', text: 'Hello Dr. Johnson, I had a question about my recent lab results.', sender: 'user', time: '10:30 AM' },
    { id: '2', text: 'Hi John! I\'ve reviewed your results. Everything looks good overall.', sender: 'provider', time: '2:15 PM' },
    { id: '3', text: 'Your cholesterol levels are within normal range. Keep up the good work with diet and exercise.', sender: 'provider', time: '2:15 PM' },
    { id: '4', text: 'That\'s great to hear! Thank you for reviewing them.', sender: 'user', time: '2:45 PM' },
  ];

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <ScrollView contentContainerStyle={styles.messagesContainer}>
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageBubble,
              message.sender === 'user' ? styles.userMessage : styles.providerMessage,
            ]}
          >
            {message.sender === 'provider' && (
              <Avatar.Icon size={32} icon="doctor" style={{ backgroundColor: theme.colors.primary, marginRight: 8 }} />
            )}
            <View style={{ flex: 1 }}>
              <Card style={[
                styles.messageCard,
                { backgroundColor: message.sender === 'user' ? theme.colors.primary : '#F3F4F6' }
              ]}>
                <Card.Content style={styles.messageContent}>
                  <Text
                    variant="bodyMedium"
                    style={{ color: message.sender === 'user' ? '#fff' : theme.colors.onSurface }}
                  >
                    {message.text}
                  </Text>
                </Card.Content>
              </Card>
              <Text
                variant="bodySmall"
                style={{
                  color: theme.colors.onSurfaceVariant,
                  marginTop: 4,
                  textAlign: message.sender === 'user' ? 'right' : 'left',
                  marginLeft: message.sender === 'provider' ? 8 : 0,
                }}
              >
                {message.time}
              </Text>
            </View>
            {message.sender === 'user' && <View style={{ width: 40 }} />}
          </View>
        ))}
      </ScrollView>

      <View style={[styles.inputContainer, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.outline }]}>
        <TextInput
          mode="outlined"
          placeholder="Type a message..."
          value={messageText}
          onChangeText={setMessageText}
          style={styles.input}
          multiline
        />
        <IconButton
          icon="send"
          iconColor={theme.colors.primary}
          size={24}
          onPress={() => setMessageText('')}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  messagesContainer: {
    flexGrow: 1,
    padding: 16,
  },
  messageBubble: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  userMessage: {
    justifyContent: 'flex-end',
  },
  providerMessage: {
    justifyContent: 'flex-start',
  },
  messageCard: {
    maxWidth: '80%',
  },
  messageContent: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    maxHeight: 100,
  },
});
