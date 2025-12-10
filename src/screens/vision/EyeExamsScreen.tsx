import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, FAB, Searchbar } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface EyeExam {
  id: string;
  date: string;
  doctor: string;
  facility: string;
  exam_type: 'comprehensive' | 'routine' | 'contact_lens' | 'follow_up';
  visual_acuity_od: string;
  visual_acuity_os: string;
  prescription_od?: {
    sphere: string;
    cylinder: string;
    axis: string;
    add?: string;
  };
  prescription_os?: {
    sphere: string;
    cylinder: string;
    axis: string;
    add?: string;
  };
  findings?: string;
  recommendations?: string;
  next_exam_date?: string;
}

export default function EyeExamsScreen({ navigation }: HealthStackScreenProps<'EyeExams'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [exams, setExams] = useState<EyeExam[]>([]);
  const [filteredExams, setFilteredExams] = useState<EyeExam[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (auth.user) {
      fetchExams();
    }
  }, [auth.user]);

  useEffect(() => {
    filterExams();
  }, [searchQuery, exams]);

  const fetchExams = async () => {
    try {
      setLoading(true);

      // Mock data for now
      const mockExams: EyeExam[] = [
        {
          id: '1',
          date: '2024-11-15',
          doctor: 'Dr. Emily Rodriguez',
          facility: 'Vision Care Center',
          exam_type: 'comprehensive',
          visual_acuity_od: '20/20',
          visual_acuity_os: '20/20',
          prescription_od: {
            sphere: '-1.25',
            cylinder: '-0.50',
            axis: '180',
          },
          prescription_os: {
            sphere: '-1.50',
            cylinder: '-0.50',
            axis: '175',
          },
          findings: 'Mild myopia, otherwise healthy eyes',
          recommendations: 'Continue wearing corrective lenses, follow up in 1 year',
          next_exam_date: '2025-11-15',
        },
        {
          id: '2',
          date: '2024-06-10',
          doctor: 'Dr. Emily Rodriguez',
          facility: 'Vision Care Center',
          exam_type: 'contact_lens',
          visual_acuity_od: '20/20',
          visual_acuity_os: '20/20',
          prescription_od: {
            sphere: '-1.25',
            cylinder: '-0.50',
            axis: '180',
          },
          prescription_os: {
            sphere: '-1.50',
            cylinder: '-0.50',
            axis: '175',
          },
          findings: 'Contact lens fitting successful',
          recommendations: 'Approved for daily wear contact lenses',
        },
        {
          id: '3',
          date: '2023-11-20',
          doctor: 'Dr. Emily Rodriguez',
          facility: 'Vision Care Center',
          exam_type: 'comprehensive',
          visual_acuity_od: '20/25',
          visual_acuity_os: '20/25',
          prescription_od: {
            sphere: '-1.00',
            cylinder: '-0.50',
            axis: '180',
          },
          prescription_os: {
            sphere: '-1.25',
            cylinder: '-0.50',
            axis: '175',
          },
          findings: 'Slight increase in myopia',
          recommendations: 'Updated prescription, monitor progression',
          next_exam_date: '2024-11-20',
        },
        {
          id: '4',
          date: '2023-05-15',
          doctor: 'Dr. Robert Chen',
          facility: 'Eye Specialists',
          exam_type: 'follow_up',
          visual_acuity_od: '20/25',
          visual_acuity_os: '20/25',
          findings: 'Dry eye improving with treatment',
          recommendations: 'Continue artificial tears, follow up in 6 months',
        },
      ];

      setExams(mockExams);
      setFilteredExams(mockExams);
    } catch (error) {
      console.error('Error fetching eye exams:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterExams = () => {
    if (!searchQuery) {
      setFilteredExams(exams);
      return;
    }

    const filtered = exams.filter(
      (exam) =>
        exam.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exam.facility.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exam.findings?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setFilteredExams(filtered);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getExamTypeColor = (type: string) => {
    switch (type) {
      case 'comprehensive':
        return theme.colors.primary;
      case 'routine':
        return '#10B981';
      case 'contact_lens':
        return '#8B5CF6';
      case 'follow_up':
        return '#F59E0B';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getExamTypeIcon = (type: string) => {
    switch (type) {
      case 'comprehensive':
        return 'eye';
      case 'routine':
        return 'eye-check';
      case 'contact_lens':
        return 'circle-outline';
      case 'follow_up':
        return 'calendar-clock';
      default:
        return 'eye';
    }
  };

  const getExamTypeName = (type: string) => {
    switch (type) {
      case 'comprehensive':
        return 'Comprehensive';
      case 'routine':
        return 'Routine';
      case 'contact_lens':
        return 'Contact Lens';
      case 'follow_up':
        return 'Follow-up';
      default:
        return type;
    }
  };

  const renderExam = ({ item }: { item: EyeExam }) => (
    <Card
      style={styles.examCard}
      onPress={() => navigation.navigate('AddEyeExam', { examId: item.id })}
    >
      <Card.Content>
        <View style={styles.examHeader}>
          <View style={{ flex: 1 }}>
            <View style={styles.titleRow}>
              <List.Icon icon={getExamTypeIcon(item.exam_type)} color={getExamTypeColor(item.exam_type)} style={styles.typeIcon} />
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', flex: 1 }}>
                {getExamTypeName(item.exam_type)} Eye Exam
              </Text>
            </View>
          </View>
          <Chip
            style={{ backgroundColor: `${getExamTypeColor(item.exam_type)}20` }}
            textStyle={{ color: getExamTypeColor(item.exam_type), fontSize: 11, fontWeight: '600' }}
          >
            {item.exam_type.toUpperCase().replace('_', ' ')}
          </Chip>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {formatDate(item.date)}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="doctor" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.doctor}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="hospital-building" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.facility}
            </Text>
          </View>
        </View>

        <View style={styles.visionSection}>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
            Visual Acuity
          </Text>
          <View style={styles.visionRow}>
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                OD (Right):
              </Text>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {item.visual_acuity_od}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                OS (Left):
              </Text>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {item.visual_acuity_os}
              </Text>
            </View>
          </View>
        </View>

        {(item.prescription_od || item.prescription_os) && (
          <View style={styles.prescriptionSection}>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
              Prescription
            </Text>
            {item.prescription_od && (
              <View style={styles.prescriptionRow}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, width: 30 }}>
                  OD:
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurface, flex: 1 }}>
                  SPH {item.prescription_od.sphere} / CYL {item.prescription_od.cylinder} / AXIS {item.prescription_od.axis}
                  {item.prescription_od.add && ` / ADD ${item.prescription_od.add}`}
                </Text>
              </View>
            )}
            {item.prescription_os && (
              <View style={styles.prescriptionRow}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, width: 30 }}>
                  OS:
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurface, flex: 1 }}>
                  SPH {item.prescription_os.sphere} / CYL {item.prescription_os.cylinder} / AXIS {item.prescription_os.axis}
                  {item.prescription_os.add && ` / ADD ${item.prescription_os.add}`}
                </Text>
              </View>
            )}
          </View>
        )}

        {item.findings && (
          <View style={styles.findingsSection}>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
              Findings
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>
              {item.findings}
            </Text>
          </View>
        )}

        {item.recommendations && (
          <View style={styles.recommendationsSection}>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
              Recommendations
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface, fontStyle: 'italic' }}>
              {item.recommendations}
            </Text>
          </View>
        )}

        {item.next_exam_date && (
          <View style={[styles.nextExamBadge, { backgroundColor: theme.colors.primary + '20' }]}>
            <List.Icon icon="calendar-clock" color={theme.colors.primary} style={{ margin: 0, marginRight: 8 }} />
            <Text variant="bodySmall" style={{ color: theme.colors.primary, fontWeight: '600' }}>
              Next exam: {formatDate(item.next_exam_date)}
            </Text>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading eye exams...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search exams..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <FlatList
        data={filteredExams}
        renderItem={renderExam}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="eye" color={theme.colors.onSurfaceVariant} size={64} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 16 }}>
              No eye exams found
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              Your eye exam history will appear here
            </Text>
          </View>
        }
      />

      <FAB
        icon="plus"
        label="Add Exam"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('AddEyeExam', {})}
      />
    </View>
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
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  searchbar: {
    marginBottom: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 80,
  },
  examCard: {
    marginBottom: 12,
  },
  examHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeIcon: {
    margin: 0,
    marginRight: 8,
  },
  infoSection: {
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoIcon: {
    margin: 0,
    marginRight: 4,
  },
  visionSection: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  visionRow: {
    flexDirection: 'row',
    gap: 16,
  },
  prescriptionSection: {
    marginBottom: 12,
  },
  prescriptionRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  findingsSection: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  recommendationsSection: {
    marginBottom: 12,
  },
  nextExamBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
