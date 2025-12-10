import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, FlatList } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  TextInput,
  IconButton,
  ActivityIndicator,
  Chip,
  Avatar,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  metadata?: {
    agents_used?: string[];
    tools_called?: string[];
    confidence?: number;
    response_time_ms?: number;
    citations?: Array<{
      source_type: string;
      source_name: string;
      excerpt: string;
    }>;
  };
}

const SUGGESTED_QUESTIONS = [
  "What's covered under my medical plan?",
  "Find dentists near me",
  "Explain my deductible",
  "How do I submit a claim?",
  "What medications am I taking?",
  "Show my recent appointments",
];

export default function AskPlanIntelScreen({
  navigation,
}: MainStackScreenProps<'AskPlanIntel'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (auth.user) {
      loadConversationHistory();
    }
  }, [auth.user]);

  useEffect(() => {
    // Scroll to bottom when new messages are added
    if (messages.length > 0 && flatListRef.current) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const loadConversationHistory = async () => {
    if (!auth.user?.id) return;

    try {
      const { data: conversations } = await supabase
        .from('ai_conversations')
        .select('*')
        .eq('user_id', auth.user.id)
        .order('created_at', { ascending: false })
        .limit(1);

      if (conversations && conversations.length > 0) {
        setConversationId(conversations[0].id);

        const { data: messageHistory } = await supabase
          .from('ai_messages')
          .select('*')
          .eq('conversation_id', conversations[0].id)
          .order('created_at', { ascending: true });

        if (messageHistory) {
          setMessages(
            messageHistory.map((msg) => ({
              id: msg.id,
              role: msg.role,
              content: msg.content,
              timestamp: new Date(msg.created_at),
            }))
          );
        }
      }
    } catch (error) {
      console.error('Error loading conversation history:', error);
    }
  };

  const createConversation = async () => {
    if (!auth.user?.id) return null;

    try {
      const { data, error } = await supabase
        .from('ai_conversations')
        .insert({
          user_id: auth.user.id,
          title: 'New Conversation',
        })
        .select()
        .single();

      if (error) throw error;
      return data.id;
    } catch (error) {
      console.error('Error creating conversation:', error);
      return null;
    }
  };

  const sendMessage = async (messageText?: string) => {
    const text = messageText || inputText.trim();
    if (!text || loading) return;

    setInputText('');
    setLoading(true);

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      // Create conversation if needed
      let convId = conversationId;
      if (!convId) {
        convId = await createConversation();
        if (convId) {
          setConversationId(convId);
        }
      }

      // Save user message to database
      if (convId && auth.user?.id) {
        await supabase.from('ai_messages').insert({
          conversation_id: convId,
          user_id: auth.user.id,
          role: 'user',
          content: text,
        });
      }

      // Call the real agent-ask edge function
      await callAgentAsk(text);
    } catch (error) {
      console.error('Error sending message:', error);

      // Add error message
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const callAgentAsk = async (userMessage: string) => {
    if (!auth.user?.id) {
      throw new Error('User not authenticated');
    }

    const startTime = Date.now();

    try {
      // Get the session to extract the access token
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token;

      if (!accessToken) {
        throw new Error('No access token available');
      }

      // Fetch user's insurance policies with completed analyses
      console.log('🔍 Debug - Querying policy_analysis table:', {
        user_id: auth.user.id,
        user_email: auth.user.email,
      });

      const { data: policyAnalyses, error: policyError } = await supabase
        .from('policy_analysis')
        .select('*')
        .eq('user_id', auth.user.id);

      console.log('🔍 Debug - Policy query result:', {
        found: policyAnalyses?.length || 0,
        error: policyError?.message,
        all_statuses: policyAnalyses?.map(p => ({ id: p.id, status: p.analysis_status })),
      });

      // Filter for completed analyses (using analysis_status field, not status)
      const completedAnalyses = policyAnalyses?.filter(p => p.analysis_status === 'completed') || [];

      console.log('🔍 Debug - Completed policies:', {
        count: completedAnalyses.length,
        policy_ids: completedAnalyses.map(p => p.document_id),
        coverage_types: completedAnalyses.map(p => p.coverage_type),
      });

      const policy_ids = completedAnalyses.map(a => a.document_id);
      const policies = completedAnalyses.map(a => ({
        id: a.document_id,
        coverage_type: a.coverage_type,
        structured_data: a.structured_data,
      }));

      console.log('🔍 Debug - Calling agent-ask:', {
        user_id: auth.user.id,
        user_email: auth.user.email,
        question: userMessage.substring(0, 50) + '...',
        policy_count: policies.length,
      });

      // Call the agent-ask edge function
      const { data, error } = await supabase.functions.invoke('agent-ask', {
        body: {
          user_id: auth.user.id,
          patient_id: auth.user.id,
          question: userMessage,
          policy_ids: policy_ids,
          policies: policies,
        },
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      console.log('📥 Debug - Agent-ask response:', {
        hasData: !!data,
        hasError: !!error,
        dataKeys: data ? Object.keys(data) : [],
        error: error?.message,
      });

      if (error) {
        console.error('Agent-ask error:', error);
        throw new Error(error.message || 'Failed to get response from AI');
      }

      const responseTime = Date.now() - startTime;

      // Extract response data
      const answer = data?.answer || data?.message || 'Sorry, I could not generate a response.';
      const metadata = {
        agents_used: data?.agents_used || [],
        tools_called: data?.tools_called || [],
        confidence: data?.confidence || 0,
        response_time_ms: responseTime,
        citations: data?.citations || [],
      };

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: answer,
        timestamp: new Date(),
        metadata,
      };

      setMessages((prev) => [...prev, assistantMessage]);

      // Save assistant message to database
      if (conversationId && auth.user?.id) {
        await supabase.from('ai_messages').insert({
          conversation_id: conversationId,
          user_id: auth.user.id,
          role: 'assistant',
          content: answer,
          metadata,
        });
      }
    } catch (error) {
      console.error('Error calling agent-ask:', error);
      throw error;
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    sendMessage(question);
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.role === 'user';

    return (
      <View
        style={[
          styles.messageContainer,
          isUser ? styles.userMessageContainer : styles.assistantMessageContainer,
        ]}
      >
        {!isUser && (
          <Avatar.Icon
            size={32}
            icon="robot"
            style={[styles.avatar, { backgroundColor: theme.colors.primaryContainer }]}
          />
        )}
        <Card
          style={[
            styles.messageCard,
            isUser
              ? { backgroundColor: theme.colors.primaryContainer }
              : { backgroundColor: theme.colors.surfaceVariant },
          ]}
        >
          <Card.Content style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
            <Text
              variant="bodyMedium"
              style={{
                color: isUser ? theme.colors.onPrimaryContainer : theme.colors.onSurfaceVariant,
              }}
            >
              {item.content}
            </Text>

            {/* Show metadata for assistant messages */}
            {!isUser && item.metadata && (
              <View style={{ marginTop: 8, gap: 4 }}>
                {item.metadata.confidence !== undefined && item.metadata.confidence > 0 && (
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, opacity: 0.7 }}>
                    Confidence: {Math.round(item.metadata.confidence * 100)}%
                  </Text>
                )}
                {item.metadata.agents_used && item.metadata.agents_used.length > 0 && (
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, opacity: 0.7 }}>
                    Agents: {item.metadata.agents_used.join(', ')}
                  </Text>
                )}
                {item.metadata.response_time_ms && (
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, opacity: 0.7 }}>
                    Response time: {(item.metadata.response_time_ms / 1000).toFixed(2)}s
                  </Text>
                )}
                {item.metadata.citations && item.metadata.citations.length > 0 && (
                  <View style={{ marginTop: 4 }}>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, fontWeight: '600' }}>
                      Sources:
                    </Text>
                    {item.metadata.citations.slice(0, 2).map((citation, idx) => (
                      <Text key={idx} variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, opacity: 0.7, marginLeft: 8 }}>
                        • {citation.source_name}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            )}

            <Text
              variant="bodySmall"
              style={{
                color: isUser ? theme.colors.onPrimaryContainer : theme.colors.onSurfaceVariant,
                marginTop: 4,
                opacity: 0.7,
              }}
            >
              {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </Card.Content>
        </Card>
        {isUser && (
          <Avatar.Text
            size={32}
            label={auth.user?.email?.charAt(0).toUpperCase() || 'U'}
            style={[styles.avatar, { backgroundColor: theme.colors.primary }]}
          />
        )}
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Avatar.Icon
        size={80}
        icon="robot"
        style={{ backgroundColor: theme.colors.primaryContainer, marginBottom: 16 }}
      />
      <Text variant="headlineSmall" style={{ fontWeight: '600', marginBottom: 8 }}>
        Ask Planintel Anything
      </Text>
      <Text
        variant="bodyMedium"
        style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 24 }}
      >
        I'm your AI healthcare assistant. I can help you understand your insurance, find providers,
        manage appointments, and more.
      </Text>

      <Text
        variant="titleSmall"
        style={{ fontWeight: '600', marginBottom: 12, alignSelf: 'flex-start' }}
      >
        Try asking:
      </Text>
      <View style={styles.suggestedQuestions}>
        {SUGGESTED_QUESTIONS.map((question, index) => (
          <Chip
            key={index}
            mode="outlined"
            onPress={() => handleSuggestedQuestion(question)}
            style={styles.suggestionChip}
          >
            {question}
          </Chip>
        ))}
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.messagesContainer,
          messages.length === 0 && styles.emptyContainer,
        ]}
        ListEmptyComponent={renderEmptyState}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginLeft: 8 }}>
            Planintel is thinking...
          </Text>
        </View>
      )}

      <View style={[styles.inputContainer, { backgroundColor: theme.colors.surface }]}>
        <TextInput
          mode="outlined"
          placeholder="Ask me anything about your healthcare..."
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={() => sendMessage()}
          multiline
          maxLength={500}
          style={styles.input}
          disabled={loading}
          right={
            <TextInput.Icon
              icon="send"
              onPress={() => sendMessage()}
              disabled={!inputText.trim() || loading}
              color={inputText.trim() && !loading ? theme.colors.primary : theme.colors.onSurfaceDisabled}
            />
          }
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
    padding: 16,
    flexGrow: 1,
  },
  emptyContainer: {
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  suggestedQuestions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignSelf: 'stretch',
  },
  suggestionChip: {
    marginBottom: 8,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
  },
  assistantMessageContainer: {
    justifyContent: 'flex-start',
  },
  messageCard: {
    maxWidth: '75%',
    elevation: 1,
  },
  avatar: {
    marginHorizontal: 8,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  input: {
    backgroundColor: 'transparent',
    maxHeight: 120,
  },
});
