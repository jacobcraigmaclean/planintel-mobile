import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, List, Chip, Button, SegmentedButtons, Divider } from 'react-native-paper';
import type { RecordsStackScreenProps } from '../../navigation/types';

interface InsuranceCard {
  id: string;
  type: 'medical' | 'dental' | 'vision';
  provider: string;
  planName: string;
  memberId: string;
  groupNumber: string;
  rxBin?: string;
  rxPcn?: string;
  rxGroup?: string;
  policyHolder: string;
  effectiveDate: string;
  phone: string;
  website: string;
}

export default function InsuranceScreen({ navigation }: RecordsStackScreenProps<'Insurance'>) {
  const theme = useTheme();
  const [selectedCard, setSelectedCard] = useState<'medical' | 'dental' | 'vision'>('medical');

  const insuranceCards: InsuranceCard[] = [
    {
      id: '1',
      type: 'medical',
      provider: 'Blue Cross Blue Shield',
      planName: 'PPO Plus',
      memberId: 'ABC123456789',
      groupNumber: 'GRP-987654',
      rxBin: '003858',
      rxPcn: 'A4',
      rxGroup: 'BCBS123',
      policyHolder: 'John Doe',
      effectiveDate: '2024-01-01',
      phone: '1-800-123-4567',
      website: 'www.bcbs.com',
    },
    {
      id: '2',
      type: 'dental',
      provider: 'Delta Dental',
      planName: 'Dental PPO',
      memberId: 'DDI987654321',
      groupNumber: 'GRP-112233',
      policyHolder: 'John Doe',
      effectiveDate: '2024-01-01',
      phone: '1-800-234-5678',
      website: 'www.deltadental.com',
    },
    {
      id: '3',
      type: 'vision',
      provider: 'VSP Vision Care',
      planName: 'Vision Choice',
      memberId: 'VSP456789012',
      groupNumber: 'GRP-445566',
      policyHolder: 'John Doe',
      effectiveDate: '2024-01-01',
      phone: '1-800-345-6789',
      website: 'www.vsp.com',
    },
  ];

  const currentCard = insuranceCards.find((card) => card.type === selectedCard);

  const getCardColor = (type: string) => {
    switch (type) {
      case 'medical':
        return theme.colors.primary;
      case 'dental':
        return '#06B6D4';
      case 'vision':
        return '#8B5CF6';
      default:
        return theme.colors.primary;
    }
  };

  const getCardIcon = (type: string) => {
    switch (type) {
      case 'medical':
        return 'heart-pulse';
      case 'dental':
        return 'tooth';
      case 'vision':
        return 'eye';
      default:
        return 'card';
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Card Type Selector */}
      <SegmentedButtons
        value={selectedCard}
        onValueChange={(value) => setSelectedCard(value as 'medical' | 'dental' | 'vision')}
        buttons={[
          { value: 'medical', label: 'Medical', icon: 'heart-pulse' },
          { value: 'dental', label: 'Dental', icon: 'tooth' },
          { value: 'vision', label: 'Vision', icon: 'eye' },
        ]}
        style={styles.segmentedButtons}
      />

      {currentCard && (
        <>
          {/* Digital Insurance Card */}
          <Card style={[styles.insuranceCard, { backgroundColor: getCardColor(currentCard.type) }]}>
            <Card.Content>
              <View style={styles.cardHeader}>
                <View>
                  <Text variant="titleLarge" style={{ color: '#fff', fontWeight: 'bold' }}>
                    {currentCard.provider}
                  </Text>
                  <Text variant="bodyMedium" style={{ color: '#fff', opacity: 0.9, marginTop: 4 }}>
                    {currentCard.planName}
                  </Text>
                </View>
                <List.Icon icon={getCardIcon(currentCard.type)} color="#fff" size={40} style={{ margin: 0 }} />
              </View>

              <Divider style={[styles.cardDivider, { backgroundColor: '#fff', opacity: 0.3 }]} />

              <View style={styles.cardInfo}>
                <View style={styles.infoRow}>
                  <Text variant="bodySmall" style={styles.cardLabel}>
                    Member ID
                  </Text>
                  <Text variant="titleMedium" style={styles.cardValue}>
                    {currentCard.memberId}
                  </Text>
                </View>

                <View style={styles.infoRow}>
                  <Text variant="bodySmall" style={styles.cardLabel}>
                    Group Number
                  </Text>
                  <Text variant="titleMedium" style={styles.cardValue}>
                    {currentCard.groupNumber}
                  </Text>
                </View>

                {currentCard.rxBin && (
                  <>
                    <Divider style={[styles.cardDivider, { backgroundColor: '#fff', opacity: 0.3 }]} />
                    <Text variant="bodySmall" style={[styles.cardLabel, { marginBottom: 8 }]}>
                      PRESCRIPTION INFORMATION
                    </Text>
                    <View style={styles.rxInfo}>
                      <View style={styles.rxItem}>
                        <Text variant="bodySmall" style={styles.cardLabel}>
                          RX BIN
                        </Text>
                        <Text variant="bodyLarge" style={styles.cardValue}>
                          {currentCard.rxBin}
                        </Text>
                      </View>
                      <View style={styles.rxItem}>
                        <Text variant="bodySmall" style={styles.cardLabel}>
                          RX PCN
                        </Text>
                        <Text variant="bodyLarge" style={styles.cardValue}>
                          {currentCard.rxPcn}
                        </Text>
                      </View>
                      <View style={styles.rxItem}>
                        <Text variant="bodySmall" style={styles.cardLabel}>
                          RX GROUP
                        </Text>
                        <Text variant="bodyLarge" style={styles.cardValue}>
                          {currentCard.rxGroup}
                        </Text>
                      </View>
                    </View>
                  </>
                )}
              </View>

              <View style={styles.cardFooter}>
                <Text variant="bodySmall" style={styles.cardLabel}>
                  Policy Holder: {currentCard.policyHolder}
                </Text>
                <Text variant="bodySmall" style={styles.cardLabel}>
                  Effective: {new Date(currentCard.effectiveDate).toLocaleDateString()}
                </Text>
              </View>
            </Card.Content>
          </Card>

          {/* Card Actions */}
          <View style={styles.actionsContainer}>
            <Button
              mode="outlined"
              icon="qrcode"
              onPress={() => {}}
              style={styles.actionButton}
              contentStyle={styles.buttonContent}
            >
              Show QR Code
            </Button>
            <Button
              mode="outlined"
              icon="share-variant"
              onPress={() => {}}
              style={styles.actionButton}
              contentStyle={styles.buttonContent}
            >
              Share
            </Button>
          </View>

          {/* Plan Details */}
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
                Plan Details
              </Text>

              <View style={styles.detailRow}>
                <List.Icon icon="phone" color={theme.colors.primary} style={styles.detailIcon} />
                <View style={{ flex: 1 }}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Customer Service
                  </Text>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginTop: 2 }}>
                    {currentCard.phone}
                  </Text>
                </View>
                <Button mode="text" onPress={() => {}}>
                  Call
                </Button>
              </View>

              <View style={styles.detailRow}>
                <List.Icon icon="web" color={theme.colors.primary} style={styles.detailIcon} />
                <View style={{ flex: 1 }}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Website
                  </Text>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginTop: 2 }}>
                    {currentCard.website}
                  </Text>
                </View>
                <Button mode="text" onPress={() => {}}>
                  Visit
                </Button>
              </View>
            </Card.Content>
          </Card>

          {/* Coverage Summary */}
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
                Coverage Summary
              </Text>

              {currentCard.type === 'medical' && (
                <>
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Annual Deductible
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      $1,500
                    </Text>
                  </View>
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Deductible Met
                    </Text>
                    <Text variant="bodyMedium" style={{ color: '#10B981', fontWeight: '600' }}>
                      $750 (50%)
                    </Text>
                  </View>
                  <Divider style={styles.divider} />
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Out-of-Pocket Max
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      $6,000
                    </Text>
                  </View>
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Primary Care Copay
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      $25
                    </Text>
                  </View>
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Specialist Copay
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      $50
                    </Text>
                  </View>
                </>
              )}

              {currentCard.type === 'dental' && (
                <>
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Annual Maximum
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      $2,000
                    </Text>
                  </View>
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Used This Year
                    </Text>
                    <Text variant="bodyMedium" style={{ color: '#10B981', fontWeight: '600' }}>
                      $450
                    </Text>
                  </View>
                  <Divider style={styles.divider} />
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Preventive Care
                    </Text>
                    <Text variant="bodyMedium" style={{ color: '#10B981', fontWeight: '600' }}>
                      100%
                    </Text>
                  </View>
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Basic Procedures
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      80%
                    </Text>
                  </View>
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Major Procedures
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      50%
                    </Text>
                  </View>
                </>
              )}

              {currentCard.type === 'vision' && (
                <>
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Eye Exam Copay
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      $10
                    </Text>
                  </View>
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Frames Allowance
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      $150
                    </Text>
                  </View>
                  <View style={styles.coverageRow}>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                      Contact Lenses
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                      $150
                    </Text>
                  </View>
                </>
              )}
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
  segmentedButtons: {
    marginBottom: 24,
  },
  insuranceCard: {
    marginBottom: 16,
    elevation: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cardDivider: {
    marginVertical: 16,
  },
  cardInfo: {
    marginBottom: 16,
  },
  infoRow: {
    marginBottom: 12,
  },
  cardLabel: {
    color: '#fff',
    opacity: 0.8,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  cardValue: {
    color: '#fff',
    fontWeight: '600',
    marginTop: 4,
  },
  rxInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rxItem: {
    flex: 1,
  },
  cardFooter: {
    marginTop: 8,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
  },
  buttonContent: {
    paddingVertical: 4,
  },
  card: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  detailIcon: {
    margin: 0,
    marginRight: 12,
  },
  coverageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  divider: {
    marginVertical: 8,
  },
});
