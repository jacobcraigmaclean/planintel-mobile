import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, Card, Button, useTheme, Divider, IconButton } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;

export default function InsuranceCardsScreen() {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [showBack, setShowBack] = useState(false);

  // Mock insurance data - in production, this would come from Supabase
  const insuranceCard = {
    planName: 'Blue Cross Blue Shield',
    planType: 'PPO',
    memberName: auth.user?.email?.split('@')[0] || 'Member',
    memberId: 'BC123456789',
    groupNumber: 'GRP987654',
    rxBin: '610014',
    rxPcn: 'BCBS',
    rxGroup: 'RXGRP123',
    effectiveDate: '01/01/2024',
    copays: {
      primaryCare: '$25',
      specialist: '$50',
      emergency: '$250',
      rxGeneric: '$10',
      rxBrand: '$40',
    },
    customerService: '1-800-BCBS-HELP',
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Text variant="headlineSmall" style={[styles.title, { color: theme.colors.onBackground }]}>
        My Insurance Cards
      </Text>

      {/* Main Insurance Card */}
      <Card style={[styles.card, { backgroundColor: theme.colors.primary }]}>
        <Card.Content>
          {!showBack ? (
            /* Front of Card */
            <View>
              <View style={styles.cardHeader}>
                <Text variant="titleLarge" style={styles.cardTitle}>
                  {insuranceCard.planName}
                </Text>
                <IconButton
                  icon="sync"
                  iconColor="white"
                  size={20}
                  onPress={() => setShowBack(!showBack)}
                />
              </View>

              <Text variant="bodyMedium" style={styles.cardSubtitle}>
                {insuranceCard.planType} Plan
              </Text>

              <Divider style={styles.divider} />

              <View style={styles.infoRow}>
                <Text variant="labelMedium" style={styles.label}>
                  Member Name
                </Text>
                <Text variant="bodyLarge" style={styles.value}>
                  {insuranceCard.memberName}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text variant="labelMedium" style={styles.label}>
                  Member ID
                </Text>
                <Text variant="bodyLarge" style={styles.value}>
                  {insuranceCard.memberId}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text variant="labelMedium" style={styles.label}>
                  Group Number
                </Text>
                <Text variant="bodyLarge" style={styles.value}>
                  {insuranceCard.groupNumber}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text variant="labelMedium" style={styles.label}>
                  Effective Date
                </Text>
                <Text variant="bodyLarge" style={styles.value}>
                  {insuranceCard.effectiveDate}
                </Text>
              </View>

              <View style={styles.tapHint}>
                <Text variant="labelSmall" style={styles.hintText}>
                  Tap sync icon to see prescription info
                </Text>
              </View>
            </View>
          ) : (
            /* Back of Card - Prescription Info */
            <View>
              <View style={styles.cardHeader}>
                <Text variant="titleLarge" style={styles.cardTitle}>
                  Prescription Information
                </Text>
                <IconButton
                  icon="sync"
                  iconColor="white"
                  size={20}
                  onPress={() => setShowBack(!showBack)}
                />
              </View>

              <Divider style={styles.divider} />

              <View style={styles.infoRow}>
                <Text variant="labelMedium" style={styles.label}>
                  RX BIN
                </Text>
                <Text variant="bodyLarge" style={styles.value}>
                  {insuranceCard.rxBin}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text variant="labelMedium" style={styles.label}>
                  RX PCN
                </Text>
                <Text variant="bodyLarge" style={styles.value}>
                  {insuranceCard.rxPcn}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text variant="labelMedium" style={styles.label}>
                  RX Group
                </Text>
                <Text variant="bodyLarge" style={styles.value}>
                  {insuranceCard.rxGroup}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text variant="labelMedium" style={styles.label}>
                  Member ID
                </Text>
                <Text variant="bodyLarge" style={styles.value}>
                  {insuranceCard.memberId}
                </Text>
              </View>

              <View style={styles.tapHint}>
                <Text variant="labelSmall" style={styles.hintText}>
                  Tap sync icon to see member info
                </Text>
              </View>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Copays Section */}
      <Card style={styles.copayCard}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Your Copays
          </Text>

          <View style={styles.copayGrid}>
            <View style={styles.copayItem}>
              <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                Primary Care
              </Text>
              <Text variant="titleMedium" style={{ color: theme.colors.primary }}>
                {insuranceCard.copays.primaryCare}
              </Text>
            </View>

            <View style={styles.copayItem}>
              <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                Specialist
              </Text>
              <Text variant="titleMedium" style={{ color: theme.colors.primary }}>
                {insuranceCard.copays.specialist}
              </Text>
            </View>

            <View style={styles.copayItem}>
              <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                Emergency
              </Text>
              <Text variant="titleMedium" style={{ color: theme.colors.primary }}>
                {insuranceCard.copays.emergency}
              </Text>
            </View>

            <View style={styles.copayItem}>
              <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                RX Generic
              </Text>
              <Text variant="titleMedium" style={{ color: theme.colors.primary }}>
                {insuranceCard.copays.rxGeneric}
              </Text>
            </View>

            <View style={styles.copayItem}>
              <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                RX Brand
              </Text>
              <Text variant="titleMedium" style={{ color: theme.colors.primary }}>
                {insuranceCard.copays.rxBrand}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Customer Service */}
      <Card style={styles.serviceCard}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Customer Service
          </Text>
          <Text variant="bodyLarge" style={{ color: theme.colors.primary, marginTop: 8 }}>
            {insuranceCard.customerService}
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
            Available 24/7
          </Text>
        </Card.Content>
      </Card>

      {/* Help Text */}
      <View style={styles.helpSection}>
        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center' }}>
          Show this card to your healthcare provider at check-in or when picking up prescriptions.
        </Text>
      </View>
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
  title: {
    marginBottom: 16,
    fontWeight: 'bold',
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    color: 'white',
    fontWeight: 'bold',
    flex: 1,
  },
  cardSubtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 16,
  },
  divider: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 16,
  },
  infoRow: {
    marginBottom: 12,
  },
  label: {
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 4,
  },
  value: {
    color: 'white',
    fontWeight: '600',
  },
  tapHint: {
    marginTop: 8,
    alignItems: 'center',
  },
  hintText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontStyle: 'italic',
  },
  copayCard: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  copayGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  copayItem: {
    width: '45%',
  },
  serviceCard: {
    marginBottom: 16,
  },
  helpSection: {
    marginTop: 8,
    marginBottom: 24,
  },
});
