import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, Button, List, Chip, Divider } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

export default function TelemedicineScreen({ navigation, route }: MainStackScreenProps<'Telemedicine'>) {
  const { appointmentId } = route.params || {};
  const theme = useTheme();
  const [visitStage, setVisitStage] = useState<'waiting' | 'questionnaire' | 'active'>('waiting');

  const appointment = {
    id: appointmentId || '1',
    provider: 'Dr. Sarah Johnson',
    specialty: 'Primary Care',
    date: '2024-02-15',
    time: '2:00 PM',
    scheduledStart: '2:00 PM',
    estimatedDuration: '15 min',
  };

  const questionnaire = [
    { id: '1', question: 'What is the primary reason for your visit today?', answer: '' },
    { id: '2', question: 'Are you experiencing any symptoms?', answer: '' },
    { id: '3', question: 'Have you taken any medication today?', answer: '' },
    { id: '4', question: 'Do you have any allergies?', answer: '' },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Appointment Info */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                {appointment.provider}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {appointment.specialty}
              </Text>
            </View>
            <Chip style={{ backgroundColor: theme.colors.primaryContainer }} textStyle={{ color: theme.colors.primary, fontWeight: '600' }}>
              VIDEO
            </Chip>
          </View>

          <Divider style={{ marginVertical: 16 }} />

          <View style={styles.infoRow}>
            <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} style={styles.icon} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Scheduled for
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {new Date(appointment.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {appointment.time}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="clock-outline" color={theme.colors.onSurfaceVariant} style={styles.icon} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Estimated duration
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {appointment.estimatedDuration}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Waiting Room */}
      {visitStage === 'waiting' && (
        <>
          <Card style={[styles.card, { backgroundColor: theme.colors.primaryContainer }]}>
            <Card.Content>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <List.Icon icon="clock-check-outline" color={theme.colors.primary} size={32} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text variant="titleSmall" style={{ color: theme.colors.primary, fontWeight: '600' }}>
                    Virtual Waiting Room
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurface, marginTop: 4 }}>
                    Your provider will be with you shortly. Please complete the pre-visit questionnaire while you wait.
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 16 }}>
                Before Your Visit
              </Text>

              <List.Item
                title="Complete Pre-Visit Questionnaire"
                description="Help your provider prepare for the visit"
                left={() => <List.Icon icon="clipboard-text" color={theme.colors.primary} />}
                right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
                onPress={() => setVisitStage('questionnaire')}
                style={styles.listItem}
              />

              <List.Item
                title="Test Your Connection"
                description="Check camera and microphone"
                left={() => <List.Icon icon="video-check" color={theme.colors.primary} />}
                right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
                onPress={() => {}}
                style={styles.listItem}
              />

              <List.Item
                title="Review Your Medical History"
                description="Ensure information is up to date"
                left={() => <List.Icon icon="file-document" color={theme.colors.primary} />}
                right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
                onPress={() => {}}
                style={styles.listItem}
              />
            </Card.Content>
          </Card>

          <Button
            mode="contained"
            onPress={() => setVisitStage('active')}
            style={styles.button}
            contentStyle={{ paddingVertical: 8 }}
            icon="video"
          >
            Join Video Call
          </Button>
        </>
      )}

      {/* Pre-Visit Questionnaire */}
      {visitStage === 'questionnaire' && (
        <>
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
                Pre-Visit Questionnaire
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 16 }}>
                Please answer the following questions to help prepare for your visit
              </Text>

              {questionnaire.map((item, index) => (
                <View key={item.id} style={{ marginBottom: 16 }}>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, marginBottom: 8 }}>
                    {index + 1}. {item.question}
                  </Text>
                  <Card style={{ backgroundColor: theme.colors.surfaceVariant }}>
                    <Card.Content>
                      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                        Tap to answer...
                      </Text>
                    </Card.Content>
                  </Card>
                </View>
              ))}

              <Button
                mode="contained"
                onPress={() => setVisitStage('waiting')}
                style={styles.button}
              >
                Submit Questionnaire
              </Button>
            </Card.Content>
          </Card>
        </>
      )}

      {/* Active Video Call */}
      {visitStage === 'active' && (
        <>
          <Card style={[styles.card, { backgroundColor: '#000', minHeight: 400 }]}>
            <Card.Content style={{ alignItems: 'center', justifyContent: 'center', minHeight: 350 }}>
              <List.Icon icon="video" color="#fff" size={80} />
              <Text variant="titleMedium" style={{ color: '#fff', marginTop: 16 }}>
                Video Call Active
              </Text>
              <Text variant="bodySmall" style={{ color: '#fff', marginTop: 8, opacity: 0.8 }}>
                Connected with {appointment.provider}
              </Text>

              <View style={styles.callControls}>
                <Button
                  mode="contained"
                  icon="microphone-off"
                  onPress={() => {}}
                  style={[styles.controlButton, { backgroundColor: theme.colors.error }]}
                  labelStyle={{ color: '#fff' }}
                >
                  Mute
                </Button>
                <Button
                  mode="contained"
                  icon="video-off"
                  onPress={() => {}}
                  style={[styles.controlButton, { backgroundColor: theme.colors.error }]}
                  labelStyle={{ color: '#fff' }}
                >
                  Camera
                </Button>
                <Button
                  mode="contained"
                  icon="phone-hangup"
                  onPress={() => setVisitStage('waiting')}
                  style={[styles.controlButton, { backgroundColor: '#DC2626' }]}
                  labelStyle={{ color: '#fff' }}
                >
                  End Call
                </Button>
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
                In-Call Actions
              </Text>

              <List.Item
                title="Share Screen"
                left={() => <List.Icon icon="monitor-share" color={theme.colors.primary} />}
                right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
                onPress={() => {}}
                style={styles.listItem}
              />

              <List.Item
                title="Send Message"
                left={() => <List.Icon icon="message-text" color={theme.colors.primary} />}
                right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
                onPress={() => {}}
                style={styles.listItem}
              />

              <List.Item
                title="View Medical Records"
                left={() => <List.Icon icon="file-document" color={theme.colors.primary} />}
                right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
                onPress={() => {}}
                style={styles.listItem}
              />
            </Card.Content>
          </Card>
        </>
      )}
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
  card: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    margin: 0,
    marginRight: 12,
  },
  listItem: {
    paddingHorizontal: 0,
  },
  button: {
    marginTop: 8,
  },
  callControls: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
    flexWrap: 'wrap',
  },
  controlButton: {
    minWidth: 100,
  },
});
