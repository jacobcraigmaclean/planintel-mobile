import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Button, Chip, Divider, ProgressBar } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface PrimaryEyeDoctor {
  id: string;
  name: string;
  practice: string;
  phone: string;
  address: string;
  lastVisit?: string;
  nextAppointment?: string;
}

interface VisionBenefits {
  examCoverage: string;
  frameAllowance: number;
  frameAllowanceUsed: number;
  contactLensAllowance: number;
  contactLensAllowanceUsed: number;
  coverageLevel: string;
}

interface Prescription {
  id: string;
  type: 'eyeglasses' | 'contacts';
  date: string;
  od_sphere?: string;
  od_cylinder?: string;
  od_axis?: string;
  os_sphere?: string;
  os_cylinder?: string;
  os_axis?: string;
}

export default function VisionDashboardScreen({ navigation }: HealthStackScreenProps<'VisionDashboard'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [primaryEyeDoctor, setPrimaryEyeDoctor] = useState<PrimaryEyeDoctor | null>(null);
  const [benefits, setBenefits] = useState<VisionBenefits | null>(null);
  const [prescription, setPrescription] = useState<Prescription | null>(null);

  useEffect(() => {
    if (auth.user) {
      fetchVisionData();
    }
  }, [auth.user]);

  const fetchVisionData = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      // Mock data for now
      setPrimaryEyeDoctor({
        id: 'eye-doc-1',
        name: 'Dr. Emily Rodriguez',
        practice: 'ClearView Eye Center',
        phone: '(555) 345-6789',
        address: '789 Vision Way, Los Angeles, CA 90003',
        lastVisit: '2024-06-15',
        nextAppointment: '2025-06-15',
      });

      setBenefits({
        examCoverage: 'Fully Covered',
        frameAllowance: 150,
        frameAllowanceUsed: 0,
        contactLensAllowance: 150,
        contactLensAllowanceUsed: 120,
        coverageLevel: 'Premium Vision',
      });

      setPrescription({
        id: 'rx-1',
        type: 'eyeglasses',
        date: '2024-06-15',
        od_sphere: '-2.00',
        od_cylinder: '-0.50',
        od_axis: '180',
        os_sphere: '-2.25',
        os_cylinder: '-0.75',
        os_axis: '175',
      });

    } catch (error) {
      console.error('Error fetching vision data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading your vision information...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Current Prescription Card */}
      {prescription && (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.headerRow}>
              <List.Icon icon="glasses" color={theme.colors.primary} />
              <View style={{ flex: 1 }}>
                <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                  Current Prescription
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  {formatDate(prescription.date)}
                </Text>
              </View>
              <Chip
                style={{ backgroundColor: theme.colors.primaryContainer }}
                textStyle={{ color: theme.colors.primary, fontSize: 11 }}
              >
                {prescription.type === 'eyeglasses' ? 'Eyeglasses' : 'Contacts'}
              </Chip>
            </View>

            <Divider style={styles.divider} />

            <View style={styles.prescriptionTable}>
              <View style={styles.tableRow}>
                <Text variant="labelMedium" style={[styles.tableHeader, { color: theme.colors.onSurfaceVariant }]}>
                  Eye
                </Text>
                <Text variant="labelMedium" style={[styles.tableHeader, { color: theme.colors.onSurfaceVariant }]}>
                  Sphere
                </Text>
                <Text variant="labelMedium" style={[styles.tableHeader, { color: theme.colors.onSurfaceVariant }]}>
                  Cylinder
                </Text>
                <Text variant="labelMedium" style={[styles.tableHeader, { color: theme.colors.onSurfaceVariant }]}>
                  Axis
                </Text>
              </View>

              <View style={styles.tableRow}>
                <Text variant="bodyMedium" style={[styles.tableCell, { color: theme.colors.onSurface, fontWeight: '600' }]}>
                  OD (Right)
                </Text>
                <Text variant="bodyMedium" style={[styles.tableCell, { color: theme.colors.onSurface }]}>
                  {prescription.od_sphere}
                </Text>
                <Text variant="bodyMedium" style={[styles.tableCell, { color: theme.colors.onSurface }]}>
                  {prescription.od_cylinder}
                </Text>
                <Text variant="bodyMedium" style={[styles.tableCell, { color: theme.colors.onSurface }]}>
                  {prescription.od_axis}°
                </Text>
              </View>

              <View style={styles.tableRow}>
                <Text variant="bodyMedium" style={[styles.tableCell, { color: theme.colors.onSurface, fontWeight: '600' }]}>
                  OS (Left)
                </Text>
                <Text variant="bodyMedium" style={[styles.tableCell, { color: theme.colors.onSurface }]}>
                  {prescription.os_sphere}
                </Text>
                <Text variant="bodyMedium" style={[styles.tableCell, { color: theme.colors.onSurface }]}>
                  {prescription.os_cylinder}
                </Text>
                <Text variant="bodyMedium" style={[styles.tableCell, { color: theme.colors.onSurface }]}>
                  {prescription.os_axis}°
                </Text>
              </View>
            </View>

            <Button
              mode="outlined"
              icon="file-document"
              onPress={() => {}}
              style={styles.button}
              contentStyle={styles.buttonContent}
            >
              View Full Prescription
            </Button>
          </Card.Content>
        </Card>
      )}

      {/* Primary Eye Doctor Card */}
      {primaryEyeDoctor && (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.headerRow}>
              <List.Icon icon="eye" color={theme.colors.primary} />
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold', flex: 1 }}>
                Primary Eye Doctor
              </Text>
            </View>

            <View style={styles.providerInfo}>
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {primaryEyeDoctor.name}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {primaryEyeDoctor.practice}
              </Text>
            </View>

            <Divider style={styles.divider} />

            <List.Item
              title="Phone"
              description={primaryEyeDoctor.phone}
              left={() => <List.Icon icon="phone" color={theme.colors.primary} />}
              titleStyle={{ color: theme.colors.onSurface, fontSize: 14 }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
              style={styles.listItem}
            />

            <List.Item
              title="Address"
              description={primaryEyeDoctor.address}
              left={() => <List.Icon icon="map-marker" color={theme.colors.primary} />}
              titleStyle={{ color: theme.colors.onSurface, fontSize: 14 }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
              style={styles.listItem}
            />

            {primaryEyeDoctor.lastVisit && (
              <List.Item
                title="Last Eye Exam"
                description={formatDate(primaryEyeDoctor.lastVisit)}
                left={() => <List.Icon icon="calendar-check" color={theme.colors.primary} />}
                titleStyle={{ color: theme.colors.onSurface, fontSize: 14 }}
                descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
                style={styles.listItem}
              />
            )}

            {primaryEyeDoctor.nextAppointment && (
              <List.Item
                title="Next Appointment"
                description={formatDate(primaryEyeDoctor.nextAppointment)}
                left={() => <List.Icon icon="calendar-clock" color={theme.colors.primary} />}
                titleStyle={{ color: theme.colors.onSurface, fontSize: 14 }}
                descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
                style={styles.listItem}
              />
            )}

            <View style={styles.buttonRow}>
              <Button
                mode="contained"
                icon="calendar-plus"
                onPress={() => {}}
                style={styles.actionButton}
                contentStyle={styles.buttonContent}
              >
                Book Exam
              </Button>
              <Button
                mode="outlined"
                icon="phone"
                onPress={() => {}}
                style={styles.actionButton}
                contentStyle={styles.buttonContent}
              >
                Call Office
              </Button>
            </View>
          </Card.Content>
        </Card>
      )}

      {/* Benefits Summary Card */}
      {benefits && (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.headerRow}>
              <List.Icon icon="shield-check" color={theme.colors.primary} />
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold', flex: 1 }}>
                Vision Benefits
              </Text>
            </View>

            <Chip
              icon="certificate"
              style={{ backgroundColor: theme.colors.primaryContainer, alignSelf: 'flex-start', marginTop: 8 }}
              textStyle={{ color: theme.colors.primary }}
            >
              {benefits.coverageLevel}
            </Chip>

            <Divider style={styles.divider} />

            <View style={styles.benefitItem}>
              <View style={styles.benefitHeader}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                  Eye Exam
                </Text>
                <Chip
                  icon="check-circle"
                  style={{ backgroundColor: '#10B98120' }}
                  textStyle={{ color: '#10B981', fontSize: 12 }}
                >
                  {benefits.examCoverage}
                </Chip>
              </View>
            </View>

            <View style={styles.benefitItem}>
              <View style={styles.benefitHeader}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                  Frame Allowance
                </Text>
                <Text variant="titleMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                  {formatCurrency(benefits.frameAllowanceUsed)} / {formatCurrency(benefits.frameAllowance)}
                </Text>
              </View>
              <ProgressBar
                progress={benefits.frameAllowanceUsed / benefits.frameAllowance}
                color={theme.colors.primary}
                style={styles.progressBar}
              />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {formatCurrency(benefits.frameAllowance - benefits.frameAllowanceUsed)} remaining this year
              </Text>
            </View>

            <View style={styles.benefitItem}>
              <View style={styles.benefitHeader}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                  Contact Lens Allowance
                </Text>
                <Text variant="titleMedium" style={{ color: theme.colors.secondary, fontWeight: 'bold' }}>
                  {formatCurrency(benefits.contactLensAllowanceUsed)} / {formatCurrency(benefits.contactLensAllowance)}
                </Text>
              </View>
              <ProgressBar
                progress={benefits.contactLensAllowanceUsed / benefits.contactLensAllowance}
                color={theme.colors.secondary}
                style={styles.progressBar}
              />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {formatCurrency(benefits.contactLensAllowance - benefits.contactLensAllowanceUsed)} remaining this year
              </Text>
            </View>

            <Button
              mode="outlined"
              icon="information"
              onPress={() => {}}
              style={styles.button}
              contentStyle={styles.buttonContent}
            >
              View Full Benefits
            </Button>
          </Card.Content>
        </Card>
      )}

      {/* Quick Actions */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Quick Actions
          </Text>

          <List.Item
            title="Eye Exams"
            description="View your eye exam history"
            left={() => <List.Icon icon="eye-check" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('EyeExams')}
            style={styles.listItem}
          />

          <List.Item
            title="Prescriptions"
            description="View all eyeglass and contact prescriptions"
            left={() => <List.Icon icon="file-document" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('PrescriptionsHistory')}
            style={styles.listItem}
          />

          <List.Item
            title="Order Contacts"
            description="Reorder your contact lenses"
            left={() => <List.Icon icon="shopping" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('OrderContacts')}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>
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
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  divider: {
    marginVertical: 16,
  },
  button: {
    marginTop: 16,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  providerInfo: {
    marginTop: 12,
  },
  listItem: {
    paddingHorizontal: 0,
    paddingVertical: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
  },
  benefitItem: {
    marginBottom: 20,
  },
  benefitHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  prescriptionTable: {
    gap: 12,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  tableHeader: {
    flex: 1,
    textAlign: 'center',
  },
  tableCell: {
    flex: 1,
    textAlign: 'center',
  },
});
