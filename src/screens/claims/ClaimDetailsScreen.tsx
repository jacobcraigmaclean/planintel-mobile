import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  ActivityIndicator,
  List,
  Chip,
  Divider,
  Surface,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import type { MainStackScreenProps } from '../../navigation/types';

interface Claim {
  id: string;
  user_id: string;
  claim_number: string;
  status: 'pending' | 'processing' | 'approved' | 'denied';
  amount: number;
  service_date: string;
  submission_date: string;
  provider_name: string;
  service_type: string;
  diagnosis_code: string | null;
  notes: string | null;
  approved_amount: number | null;
  denial_reason: string | null;
  created_at: string;
  updated_at: string;
}

export default function ClaimDetailsScreen({ route, navigation }: MainStackScreenProps<'ClaimDetails'>) {
  const theme = useTheme();
  const { claimId } = route.params;
  const [claim, setClaim] = useState<Claim | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClaimDetails();
  }, [claimId]);

  const fetchClaimDetails = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('claims')
        .select('*')
        .eq('id', claimId)
        .single();

      if (error) throw error;
      setClaim(data);
    } catch (error) {
      console.error('Error fetching claim details:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: Claim['status']) => {
    switch (status) {
      case 'approved':
        return '#10B981';
      case 'denied':
        return '#EF4444';
      case 'processing':
        return '#F59E0B';
      default:
        return '#6B7280';
    }
  };

  const getStatusLabel = (status: Claim['status']) => {
    switch (status) {
      case 'approved':
        return 'Approved';
      case 'denied':
        return 'Denied';
      case 'processing':
        return 'Processing';
      default:
        return 'Pending';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading claim details...
        </Text>
      </View>
    );
  }

  if (!claim) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground }}>
          Claim not found
        </Text>
      </View>
    );
  }

  const statusColor = getStatusColor(claim.status);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Header Card */}
      <Card style={styles.headerCard}>
        <Card.Content>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
                Claim Number
              </Text>
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                {claim.claim_number}
              </Text>
            </View>
            <Chip
              style={{ backgroundColor: `${statusColor}20` }}
              textStyle={{ color: statusColor, fontWeight: '600' }}
            >
              {getStatusLabel(claim.status)}
            </Chip>
          </View>

          <Divider style={styles.divider} />

          <View style={styles.amountSection}>
            <View style={styles.amountRow}>
              <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                Claim Amount
              </Text>
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                {formatCurrency(claim.amount)}
              </Text>
            </View>
            {claim.approved_amount !== null && (
              <View style={styles.amountRow}>
                <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                  Approved Amount
                </Text>
                <Text variant="headlineSmall" style={{ color: '#10B981', fontWeight: 'bold' }}>
                  {formatCurrency(claim.approved_amount)}
                </Text>
              </View>
            )}
          </View>
        </Card.Content>
      </Card>

      {/* Service Information */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Service Information
          </Text>

          <View style={styles.infoRow}>
            <List.Icon icon="medical-bag" color={theme.colors.onSurfaceVariant} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Service Type
              </Text>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                {claim.service_type}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="hospital-building" color={theme.colors.onSurfaceVariant} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Provider
              </Text>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                {claim.provider_name}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} />
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Service Date
              </Text>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                {formatDate(claim.service_date)}
              </Text>
            </View>
          </View>

          {claim.diagnosis_code && (
            <View style={styles.infoRow}>
              <List.Icon icon="clipboard-text" color={theme.colors.onSurfaceVariant} />
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Diagnosis Code
                </Text>
                <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                  {claim.diagnosis_code}
                </Text>
              </View>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Timeline */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Timeline
          </Text>

          <View style={styles.timelineItem}>
            <View style={[styles.timelineDot, { backgroundColor: theme.colors.primary }]} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                Claim Submitted
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {formatDate(claim.submission_date)}
              </Text>
            </View>
          </View>

          <View style={styles.timelineItem}>
            <View style={[styles.timelineDot, { backgroundColor: statusColor }]} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
                Current Status: {getStatusLabel(claim.status)}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Last Updated: {formatDate(claim.updated_at)}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Denial Reason */}
      {claim.status === 'denied' && claim.denial_reason && (
        <Card style={[styles.section, { backgroundColor: '#EF444420' }]}>
          <Card.Content>
            <View style={styles.alertHeader}>
              <List.Icon icon="alert-circle" color="#EF4444" />
              <Text variant="titleMedium" style={{ color: '#EF4444', fontWeight: '600', flex: 1 }}>
                Denial Reason
              </Text>
            </View>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, marginTop: 8 }}>
              {claim.denial_reason}
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Notes */}
      {claim.notes && (
        <Card style={styles.section}>
          <Card.Content>
            <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              Additional Notes
            </Text>
            <Surface style={[styles.notesBox, { backgroundColor: theme.colors.surfaceVariant }]}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                {claim.notes}
              </Text>
            </Surface>
          </Card.Content>
        </Card>
      )}

      {/* Breakdown Summary */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Financial Summary
          </Text>

          <View style={styles.summaryRow}>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              Total Claim Amount
            </Text>
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              {formatCurrency(claim.amount)}
            </Text>
          </View>

          {claim.approved_amount !== null && (
            <>
              <View style={styles.summaryRow}>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                  Approved Amount
                </Text>
                <Text variant="bodyLarge" style={{ color: '#10B981', fontWeight: '600' }}>
                  {formatCurrency(claim.approved_amount)}
                </Text>
              </View>

              {claim.amount !== claim.approved_amount && (
                <View style={styles.summaryRow}>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                    Difference
                  </Text>
                  <Text variant="bodyLarge" style={{ color: '#EF4444', fontWeight: '600' }}>
                    {formatCurrency(claim.amount - claim.approved_amount)}
                  </Text>
                </View>
              )}
            </>
          )}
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
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCard: {
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  divider: {
    marginVertical: 16,
  },
  amountSection: {
    gap: 12,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    paddingLeft: 8,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 16,
    marginTop: 4,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  notesBox: {
    padding: 12,
    borderRadius: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
});
