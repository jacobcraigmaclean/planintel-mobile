import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, Portal, Modal } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface ToothRecord {
  tooth_number: number;
  status: 'healthy' | 'filling' | 'crown' | 'root_canal' | 'missing' | 'implant';
  notes?: string;
  last_treatment_date?: string;
}

export default function ToothChartScreen({ navigation }: HealthStackScreenProps<'ToothChart'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [toothRecords, setToothRecords] = useState<Map<number, ToothRecord>>(new Map());
  const [selectedTooth, setSelectedTooth] = useState<ToothRecord | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    if (auth.user) {
      fetchToothRecords();
    }
  }, [auth.user]);

  const fetchToothRecords = async () => {
    try {
      setLoading(true);

      // Mock data for now - adult teeth numbering (1-32)
      const mockRecords: ToothRecord[] = [
        { tooth_number: 3, status: 'root_canal', notes: 'Root canal completed 2023', last_treatment_date: '2023-06-15' },
        { tooth_number: 14, status: 'crown', notes: 'Porcelain crown placed', last_treatment_date: '2024-03-20' },
        { tooth_number: 19, status: 'filling', notes: 'Composite filling', last_treatment_date: '2024-09-15' },
        { tooth_number: 30, status: 'root_canal', notes: 'Emergency root canal', last_treatment_date: '2023-11-05' },
        { tooth_number: 17, status: 'missing', notes: 'Extracted due to severe decay' },
      ];

      const recordsMap = new Map<number, ToothRecord>();

      // Initialize all 32 adult teeth as healthy
      for (let i = 1; i <= 32; i++) {
        recordsMap.set(i, { tooth_number: i, status: 'healthy' });
      }

      // Override with actual records
      mockRecords.forEach(record => {
        recordsMap.set(record.tooth_number, record);
      });

      setToothRecords(recordsMap);
    } catch (error) {
      console.error('Error fetching tooth records:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToothPress = (toothNumber: number) => {
    const record = toothRecords.get(toothNumber);
    if (record) {
      setSelectedTooth(record);
      setModalVisible(true);
    }
  };

  const getToothColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return '#10B981';
      case 'filling':
        return '#3B82F6';
      case 'crown':
        return '#8B5CF6';
      case 'root_canal':
        return '#F59E0B';
      case 'missing':
        return '#EF4444';
      case 'implant':
        return '#6366F1';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getToothIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'tooth';
      case 'filling':
        return 'tooth';
      case 'crown':
        return 'crown';
      case 'root_canal':
        return 'alert-circle';
      case 'missing':
        return 'close-circle';
      case 'implant':
        return 'plus-circle';
      default:
        return 'tooth';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const renderTooth = (toothNumber: number) => {
    const record = toothRecords.get(toothNumber);
    if (!record) return null;

    const color = getToothColor(record.status);

    return (
      <TouchableOpacity
        key={toothNumber}
        style={[styles.tooth, { backgroundColor: color + '20', borderColor: color }]}
        onPress={() => handleToothPress(toothNumber)}
      >
        <Text variant="labelMedium" style={{ color: color, fontWeight: '600' }}>
          {toothNumber}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderQuadrant = (title: string, start: number, end: number) => {
    const teeth = [];
    for (let i = start; i <= end; i++) {
      teeth.push(renderTooth(i));
    }
    return (
      <View style={styles.quadrant}>
        <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8, textAlign: 'center' }}>
          {title}
        </Text>
        <View style={styles.teethRow}>
          {teeth}
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading tooth chart...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold', marginBottom: 16 }}>
            Adult Tooth Chart
          </Text>

          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 16 }}>
            Tap on any tooth number to view detailed information
          </Text>

          <View style={styles.chartContainer}>
            <Text variant="labelMedium" style={{ color: theme.colors.onSurface, marginBottom: 8, textAlign: 'center' }}>
              Upper Jaw
            </Text>
            <View style={styles.jawSection}>
              {renderQuadrant('Upper Right', 1, 8)}
              {renderQuadrant('Upper Left', 9, 16)}
            </View>

            <View style={styles.divider} />

            <View style={styles.jawSection}>
              {renderQuadrant('Lower Right', 32, 25)}
              {renderQuadrant('Lower Left', 24, 17)}
            </View>
            <Text variant="labelMedium" style={{ color: theme.colors.onSurface, marginTop: 8, textAlign: 'center' }}>
              Lower Jaw
            </Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Legend
          </Text>

          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: getToothColor('healthy') }]} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>Healthy</Text>
          </View>

          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: getToothColor('filling') }]} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>Filling</Text>
          </View>

          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: getToothColor('crown') }]} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>Crown</Text>
          </View>

          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: getToothColor('root_canal') }]} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>Root Canal</Text>
          </View>

          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: getToothColor('missing') }]} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>Missing</Text>
          </View>

          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: getToothColor('implant') }]} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>Implant</Text>
          </View>
        </Card.Content>
      </Card>

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={[styles.modalContent, { backgroundColor: theme.colors.surface }]}
        >
          {selectedTooth && (
            <>
              <View style={styles.modalHeader}>
                <List.Icon
                  icon={getToothIcon(selectedTooth.status)}
                  color={getToothColor(selectedTooth.status)}
                  size={48}
                />
                <Text variant="headlineMedium" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                  Tooth #{selectedTooth.tooth_number}
                </Text>
              </View>

              <Chip
                style={{
                  backgroundColor: `${getToothColor(selectedTooth.status)}20`,
                  alignSelf: 'center',
                  marginBottom: 16,
                }}
                textStyle={{
                  color: getToothColor(selectedTooth.status),
                  fontSize: 12,
                  fontWeight: '600'
                }}
              >
                {selectedTooth.status.toUpperCase().replace('_', ' ')}
              </Chip>

              {selectedTooth.last_treatment_date && (
                <View style={styles.modalInfoRow}>
                  <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                    Last Treatment:
                  </Text>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                    {formatDate(selectedTooth.last_treatment_date)}
                  </Text>
                </View>
              )}

              {selectedTooth.notes && (
                <View style={styles.modalNotes}>
                  <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
                    Notes:
                  </Text>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                    {selectedTooth.notes}
                  </Text>
                </View>
              )}
            </>
          )}
        </Modal>
      </Portal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    margin: 16,
    marginBottom: 8,
  },
  chartContainer: {
    padding: 8,
  },
  jawSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quadrant: {
    flex: 1,
    marginHorizontal: 4,
  },
  teethRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  tooth: {
    width: 36,
    height: 36,
    margin: 2,
    borderRadius: 18,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 2,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 12,
  },
  modalContent: {
    margin: 20,
    padding: 20,
    borderRadius: 12,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  modalInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  modalNotes: {
    marginTop: 8,
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
});
