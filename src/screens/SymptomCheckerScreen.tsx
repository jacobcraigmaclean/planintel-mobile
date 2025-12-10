import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, useTheme, List, Button, Chip, Searchbar, Divider } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

export default function SymptomCheckerScreen({ navigation }: MainStackScreenProps<'SymptomChecker'>) {
  const theme = useTheme();
  const [step, setStep] = useState<'intro' | 'body' | 'symptoms' | 'severity' | 'results'>('intro');
  const [selectedBodyPart, setSelectedBodyPart] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [severity, setSeverity] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const bodyParts = [
    { id: 'head', name: 'Head', icon: 'head' },
    { id: 'chest', name: 'Chest', icon: 'heart' },
    { id: 'abdomen', name: 'Abdomen', icon: 'stomach' },
    { id: 'arms', name: 'Arms', icon: 'arm-flex' },
    { id: 'legs', name: 'Legs', icon: 'walk' },
    { id: 'back', name: 'Back', icon: 'human' },
    { id: 'throat', name: 'Throat', icon: 'microphone' },
    { id: 'other', name: 'Other', icon: 'dots-horizontal' },
  ];

  const symptomsByBodyPart: Record<string, string[]> = {
    head: ['Headache', 'Dizziness', 'Migraine', 'Blurred Vision', 'Eye Pain', 'Sinus Pressure'],
    chest: ['Chest Pain', 'Shortness of Breath', 'Cough', 'Heart Palpitations', 'Wheezing'],
    abdomen: ['Stomach Pain', 'Nausea', 'Vomiting', 'Diarrhea', 'Constipation', 'Bloating'],
    throat: ['Sore Throat', 'Difficulty Swallowing', 'Hoarse Voice', 'Swollen Glands'],
    arms: ['Arm Pain', 'Numbness', 'Weakness', 'Swelling', 'Joint Pain'],
    legs: ['Leg Pain', 'Swelling', 'Cramping', 'Numbness', 'Varicose Veins'],
    back: ['Back Pain', 'Stiffness', 'Muscle Spasms', 'Neck Pain'],
    other: ['Fever', 'Fatigue', 'Chills', 'Sweating', 'Weight Loss', 'Rash'],
  };

  const severityLevels = [
    { id: 'mild', label: 'Mild', description: 'Barely noticeable, doesn\'t affect daily activities', color: '#10B981' },
    { id: 'moderate', label: 'Moderate', description: 'Noticeable discomfort, affects some activities', color: '#F59E0B' },
    { id: 'severe', label: 'Severe', description: 'Very uncomfortable, significantly affects daily life', color: '#EF4444' },
    { id: 'emergency', label: 'Emergency', description: 'Life-threatening, needs immediate attention', color: '#DC2626' },
  ];

  const toggleSymptom = (symptom: string) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const getRecommendations = () => {
    if (severity === 'emergency') {
      return {
        urgency: 'EMERGENCY',
        urgencyColor: '#DC2626',
        recommendation: 'Seek Emergency Care Immediately',
        description: 'Based on your symptoms, you should seek immediate medical attention. Call 911 or go to the nearest emergency room.',
        actions: [
          { title: 'Call 911', icon: 'phone', action: 'emergency' },
          { title: 'Find Nearest ER', icon: 'hospital', action: 'er' },
        ],
      };
    } else if (severity === 'severe') {
      return {
        urgency: 'URGENT',
        urgencyColor: '#EF4444',
        recommendation: 'See a Doctor Within 24 Hours',
        description: 'Your symptoms require medical attention soon. Schedule an appointment with your doctor or visit an urgent care center.',
        actions: [
          { title: 'Book Appointment', icon: 'calendar', action: 'appointment' },
          { title: 'Find Urgent Care', icon: 'hospital-marker', action: 'urgent' },
          { title: 'Message Doctor', icon: 'message', action: 'message' },
        ],
      };
    } else if (severity === 'moderate') {
      return {
        urgency: 'MONITOR',
        urgencyColor: '#F59E0B',
        recommendation: 'Monitor and Schedule Appointment',
        description: 'Your symptoms should be evaluated by a healthcare provider. Monitor your symptoms and schedule an appointment if they worsen or persist.',
        actions: [
          { title: 'Book Appointment', icon: 'calendar', action: 'appointment' },
          { title: 'Message Doctor', icon: 'message', action: 'message' },
          { title: 'Home Remedies', icon: 'home', action: 'remedies' },
        ],
      };
    } else {
      return {
        urgency: 'SELF-CARE',
        urgencyColor: '#10B981',
        recommendation: 'Self-Care at Home',
        description: 'Your symptoms can likely be managed at home with self-care. Monitor your condition and seek medical attention if symptoms worsen.',
        actions: [
          { title: 'Home Remedies', icon: 'home', action: 'remedies' },
          { title: 'Message Doctor', icon: 'message', action: 'message' },
        ],
      };
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Introduction */}
      {step === 'intro' && (
        <>
          <Card style={[styles.card, { backgroundColor: theme.colors.primaryContainer }]}>
            <Card.Content>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <List.Icon icon="stethoscope" color={theme.colors.primary} size={32} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text variant="titleMedium" style={{ color: theme.colors.primary, fontWeight: '600' }}>
                    Symptom Checker
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurface, marginTop: 4 }}>
                    Answer a few questions to get personalized recommendations
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>

          <Card style={[styles.card, { backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FCA5A5' }]}>
            <Card.Content>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                <List.Icon icon="alert" color="#EF4444" size={24} />
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Text variant="titleSmall" style={{ color: '#EF4444', fontWeight: '600' }}>
                    Important Notice
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurface, marginTop: 4 }}>
                    This tool is for informational purposes only and not a substitute for professional medical advice. If you're experiencing a medical emergency, call 911 immediately.
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 16 }}>
                How it Works
              </Text>

              <View style={styles.stepItem}>
                <View style={[styles.stepNumber, { backgroundColor: theme.colors.primaryContainer }]}>
                  <Text variant="titleSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>1</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    Select Body Part
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                    Choose where you're experiencing symptoms
                  </Text>
                </View>
              </View>

              <View style={styles.stepItem}>
                <View style={[styles.stepNumber, { backgroundColor: theme.colors.primaryContainer }]}>
                  <Text variant="titleSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>2</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    Describe Symptoms
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                    Select all symptoms you're experiencing
                  </Text>
                </View>
              </View>

              <View style={styles.stepItem}>
                <View style={[styles.stepNumber, { backgroundColor: theme.colors.primaryContainer }]}>
                  <Text variant="titleSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>3</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    Assess Severity
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                    Rate how severe your symptoms are
                  </Text>
                </View>
              </View>

              <View style={styles.stepItem}>
                <View style={[styles.stepNumber, { backgroundColor: theme.colors.primaryContainer }]}>
                  <Text variant="titleSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>4</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    Get Recommendations
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                    Receive personalized next steps
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>

          <Button
            mode="contained"
            onPress={() => setStep('body')}
            style={styles.button}
            contentStyle={{ paddingVertical: 8 }}
            icon="arrow-right"
          >
            Get Started
          </Button>
        </>
      )}

      {/* Body Part Selection */}
      {step === 'body' && (
        <>
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
                Where are you experiencing symptoms?
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 16 }}>
                Select the area of your body
              </Text>

              <View style={styles.grid}>
                {bodyParts.map((part) => (
                  <TouchableOpacity
                    key={part.id}
                    style={[
                      styles.bodyPartCard,
                      selectedBodyPart === part.id && { backgroundColor: theme.colors.primaryContainer, borderColor: theme.colors.primary, borderWidth: 2 },
                    ]}
                    onPress={() => setSelectedBodyPart(part.id)}
                  >
                    <List.Icon
                      icon={part.icon}
                      color={selectedBodyPart === part.id ? theme.colors.primary : theme.colors.onSurfaceVariant}
                      size={32}
                    />
                    <Text
                      variant="bodyMedium"
                      style={{
                        color: selectedBodyPart === part.id ? theme.colors.primary : theme.colors.onSurface,
                        fontWeight: selectedBodyPart === part.id ? '600' : '400',
                        marginTop: 8,
                        textAlign: 'center',
                      }}
                    >
                      {part.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Card.Content>
          </Card>

          <View style={styles.buttonRow}>
            <Button
              mode="outlined"
              onPress={() => setStep('intro')}
              style={[styles.button, { flex: 1, marginRight: 8 }]}
            >
              Back
            </Button>
            <Button
              mode="contained"
              onPress={() => setStep('symptoms')}
              style={[styles.button, { flex: 1 }]}
              disabled={!selectedBodyPart}
            >
              Next
            </Button>
          </View>
        </>
      )}

      {/* Symptom Selection */}
      {step === 'symptoms' && selectedBodyPart && (
        <>
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
                What symptoms are you experiencing?
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 16 }}>
                Select all that apply
              </Text>

              <Searchbar
                placeholder="Search symptoms..."
                onChangeText={setSearchQuery}
                value={searchQuery}
                style={{ marginBottom: 16 }}
              />

              <View style={styles.chipContainer}>
                {symptomsByBodyPart[selectedBodyPart]
                  .filter(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((symptom) => (
                    <Chip
                      key={symptom}
                      selected={selectedSymptoms.includes(symptom)}
                      onPress={() => toggleSymptom(symptom)}
                      style={[
                        styles.chip,
                        selectedSymptoms.includes(symptom) && { backgroundColor: theme.colors.primaryContainer },
                      ]}
                      textStyle={selectedSymptoms.includes(symptom) ? { color: theme.colors.primary } : {}}
                    >
                      {symptom}
                    </Chip>
                  ))}
              </View>

              {selectedSymptoms.length > 0 && (
                <>
                  <Divider style={{ marginVertical: 16 }} />
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Selected: {selectedSymptoms.join(', ')}
                  </Text>
                </>
              )}
            </Card.Content>
          </Card>

          <View style={styles.buttonRow}>
            <Button
              mode="outlined"
              onPress={() => setStep('body')}
              style={[styles.button, { flex: 1, marginRight: 8 }]}
            >
              Back
            </Button>
            <Button
              mode="contained"
              onPress={() => setStep('severity')}
              style={[styles.button, { flex: 1 }]}
              disabled={selectedSymptoms.length === 0}
            >
              Next
            </Button>
          </View>
        </>
      )}

      {/* Severity Assessment */}
      {step === 'severity' && (
        <>
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
                How severe are your symptoms?
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 16 }}>
                Select the level that best describes your condition
              </Text>

              {severityLevels.map((level) => (
                <TouchableOpacity
                  key={level.id}
                  style={[
                    styles.severityCard,
                    severity === level.id && { backgroundColor: `${level.color}20`, borderColor: level.color, borderWidth: 2 },
                  ]}
                  onPress={() => setSeverity(level.id)}
                >
                  <View style={[styles.severityIndicator, { backgroundColor: level.color }]} />
                  <View style={{ flex: 1 }}>
                    <Text variant="titleSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      {level.label}
                    </Text>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                      {level.description}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </Card.Content>
          </Card>

          <View style={styles.buttonRow}>
            <Button
              mode="outlined"
              onPress={() => setStep('symptoms')}
              style={[styles.button, { flex: 1, marginRight: 8 }]}
            >
              Back
            </Button>
            <Button
              mode="contained"
              onPress={() => setStep('results')}
              style={[styles.button, { flex: 1 }]}
              disabled={!severity}
            >
              Get Results
            </Button>
          </View>
        </>
      )}

      {/* Results */}
      {step === 'results' && severity && (
        <>
          {(() => {
            const result = getRecommendations();
            return (
              <>
                <Card style={[styles.card, { backgroundColor: `${result.urgencyColor}20`, borderWidth: 2, borderColor: result.urgencyColor }]}>
                  <Card.Content>
                    <View style={styles.resultHeader}>
                      <Chip style={{ backgroundColor: result.urgencyColor }} textStyle={{ color: '#fff', fontWeight: 'bold' }}>
                        {result.urgency}
                      </Chip>
                    </View>
                    <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold', marginTop: 12 }}>
                      {result.recommendation}
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, marginTop: 8 }}>
                      {result.description}
                    </Text>
                  </Card.Content>
                </Card>

                <Card style={styles.card}>
                  <Card.Content>
                    <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 16 }}>
                      Your Symptoms Summary
                    </Text>
                    <View style={styles.summaryItem}>
                      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Body Part:</Text>
                      <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                        {bodyParts.find(p => p.id === selectedBodyPart)?.name}
                      </Text>
                    </View>
                    <View style={styles.summaryItem}>
                      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Symptoms:</Text>
                      <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                        {selectedSymptoms.join(', ')}
                      </Text>
                    </View>
                    <View style={styles.summaryItem}>
                      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Severity:</Text>
                      <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                        {severityLevels.find(s => s.id === severity)?.label}
                      </Text>
                    </View>
                  </Card.Content>
                </Card>

                <Card style={styles.card}>
                  <Card.Content>
                    <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
                      Recommended Actions
                    </Text>

                    {result.actions.map((action, index) => (
                      <Button
                        key={index}
                        mode="contained"
                        onPress={() => {}}
                        style={styles.actionButton}
                        icon={action.icon}
                      >
                        {action.title}
                      </Button>
                    ))}
                  </Card.Content>
                </Card>

                <Button
                  mode="outlined"
                  onPress={() => {
                    setStep('intro');
                    setSelectedBodyPart(null);
                    setSelectedSymptoms([]);
                    setSeverity(null);
                  }}
                  style={styles.button}
                  icon="refresh"
                >
                  Start New Assessment
                </Button>
              </>
            );
          })()}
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
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  button: {
    marginTop: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  bodyPartCard: {
    width: '48%',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginBottom: 4,
  },
  severityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 12,
    backgroundColor: '#F9FAFB',
  },
  severityIndicator: {
    width: 8,
    height: 40,
    borderRadius: 4,
    marginRight: 12,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  summaryItem: {
    marginBottom: 12,
  },
  actionButton: {
    marginBottom: 8,
  },
});
