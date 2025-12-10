import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, List, Chip, Button, Searchbar, SegmentedButtons } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

export default function PrescriptionManagementScreen({ navigation }: MainStackScreenProps<'PrescriptionManagement'>) {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const prescriptions = [
    {
      id: '1',
      medication: 'Lisinopril',
      dosage: '10mg',
      instructions: 'Once daily',
      prescriber: 'Dr. Sarah Johnson',
      prescribedDate: '2024-01-15',
      refillsRemaining: 3,
      pharmacy: 'CVS Pharmacy - Main St',
      status: 'active',
      lastFilled: '2024-02-01',
      nextRefillDate: '2024-03-01',
    },
    {
      id: '2',
      medication: 'Metformin',
      dosage: '500mg',
      instructions: 'Twice daily with meals',
      prescriber: 'Dr. Sarah Johnson',
      prescribedDate: '2023-11-20',
      refillsRemaining: 1,
      pharmacy: 'Walgreens - Oak Ave',
      status: 'refill_needed',
      lastFilled: '2024-01-20',
      nextRefillDate: '2024-02-20',
    },
    {
      id: '3',
      medication: 'Atorvastatin',
      dosage: '20mg',
      instructions: 'Once daily at bedtime',
      prescriber: 'Dr. Michael Chen',
      prescribedDate: '2024-02-01',
      refillsRemaining: 5,
      pharmacy: 'CVS Pharmacy - Main St',
      status: 'active',
      lastFilled: '2024-02-05',
      nextRefillDate: '2024-03-05',
    },
    {
      id: '4',
      medication: 'Amoxicillin',
      dosage: '500mg',
      instructions: 'Three times daily for 10 days',
      prescriber: 'Dr. Sarah Johnson',
      prescribedDate: '2023-12-10',
      refillsRemaining: 0,
      pharmacy: 'CVS Pharmacy - Main St',
      status: 'expired',
      lastFilled: '2023-12-10',
      nextRefillDate: null,
    },
  ];

  const pharmacies = [
    { id: '1', name: 'CVS Pharmacy - Main St', address: '123 Main St, Los Angeles, CA 90001', phone: '(555) 123-4567' },
    { id: '2', name: 'Walgreens - Oak Ave', address: '456 Oak Ave, Los Angeles, CA 90002', phone: '(555) 234-5678' },
    { id: '3', name: 'Rite Aid - Elm St', address: '789 Elm St, Los Angeles, CA 90003', phone: '(555) 345-6789' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#10B981';
      case 'refill_needed':
        return '#F59E0B';
      case 'expired':
        return '#6B7280';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'ACTIVE';
      case 'refill_needed':
        return 'REFILL NEEDED';
      case 'expired':
        return 'EXPIRED';
      default:
        return status.toUpperCase();
    }
  };

  const filteredPrescriptions = prescriptions.filter(rx => {
    const matchesSearch = rx.medication.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || rx.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Header Card */}
      <Card style={styles.headerCard}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
            E-Prescriptions
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Manage your prescriptions, request refills, and update your pharmacy
          </Text>
        </Card.Content>
      </Card>

      {/* Search */}
      <Searchbar
        placeholder="Search prescriptions..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      {/* Filter */}
      <SegmentedButtons
        value={filter}
        onValueChange={setFilter}
        buttons={[
          { value: 'all', label: 'All' },
          { value: 'active', label: 'Active' },
          { value: 'refill_needed', label: 'Refill Needed' },
        ]}
        style={styles.segmentedButtons}
      />

      {/* Prescriptions List */}
      {filteredPrescriptions.map((rx) => (
        <Card key={rx.id} style={styles.card}>
          <Card.Content>
            <View style={styles.header}>
              <View style={{ flex: 1 }}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {rx.medication}
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.primary, fontWeight: '600', marginTop: 2 }}>
                  {rx.dosage}
                </Text>
              </View>
              <Chip
                style={{ backgroundColor: `${getStatusColor(rx.status)}20` }}
                textStyle={{ color: getStatusColor(rx.status), fontSize: 10, fontWeight: '600' }}
              >
                {getStatusLabel(rx.status)}
              </Chip>
            </View>

            <View style={styles.details}>
              <View style={styles.detailRow}>
                <List.Icon icon="pill" color={theme.colors.onSurfaceVariant} style={styles.icon} />
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {rx.instructions}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <List.Icon icon="doctor" color={theme.colors.onSurfaceVariant} style={styles.icon} />
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Prescribed by {rx.prescriber}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <List.Icon icon="store" color={theme.colors.onSurfaceVariant} style={styles.icon} />
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {rx.pharmacy}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <List.Icon icon="refresh" color={theme.colors.onSurfaceVariant} style={styles.icon} />
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {rx.refillsRemaining} refills remaining
                </Text>
              </View>
              {rx.nextRefillDate && (
                <View style={styles.detailRow}>
                  <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} style={styles.icon} />
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Next refill: {new Date(rx.nextRefillDate).toLocaleDateString()}
                  </Text>
                </View>
              )}
            </View>

            {rx.status === 'refill_needed' && (
              <Button
                mode="contained"
                onPress={() => {}}
                style={styles.refillButton}
                icon="refresh"
              >
                Request Refill
              </Button>
            )}

            {rx.status === 'active' && (
              <View style={styles.buttonRow}>
                <Button
                  mode="outlined"
                  onPress={() => {}}
                  style={[styles.actionButton, { flex: 1, marginRight: 8 }]}
                  icon="refresh"
                >
                  Refill
                </Button>
                <Button
                  mode="outlined"
                  onPress={() => {}}
                  style={[styles.actionButton, { flex: 1 }]}
                  icon="pencil"
                >
                  Edit
                </Button>
              </View>
            )}
          </Card.Content>
        </Card>
      ))}

      {/* Preferred Pharmacies */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 16 }}>
            Preferred Pharmacies
          </Text>

          {pharmacies.map((pharmacy) => (
            <List.Item
              key={pharmacy.id}
              title={pharmacy.name}
              description={`${pharmacy.address}\n${pharmacy.phone}`}
              descriptionNumberOfLines={2}
              left={() => <List.Icon icon="store" color={theme.colors.primary} />}
              right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
              onPress={() => {}}
              style={styles.listItem}
            />
          ))}

          <Button
            mode="outlined"
            onPress={() => {}}
            style={styles.addButton}
            icon="plus"
          >
            Add Pharmacy
          </Button>
        </Card.Content>
      </Card>

      {/* Quick Actions */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Quick Actions
          </Text>

          <List.Item
            title="Transfer Prescriptions"
            description="Move prescriptions to a new pharmacy"
            left={() => <List.Icon icon="swap-horizontal" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
            style={styles.listItem}
          />

          <List.Item
            title="Prescription History"
            description="View all past prescriptions"
            left={() => <List.Icon icon="history" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
            style={styles.listItem}
          />

          <List.Item
            title="Compare Prices"
            description="Find the best prices nearby"
            left={() => <List.Icon icon="currency-usd" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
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
    paddingBottom: 32,
  },
  headerCard: {
    marginBottom: 16,
    backgroundColor: '#F3F4F6',
  },
  searchbar: {
    marginBottom: 16,
  },
  segmentedButtons: {
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  details: {
    marginTop: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  icon: {
    margin: 0,
    marginRight: 8,
  },
  refillButton: {
    marginTop: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 12,
  },
  actionButton: {
    marginTop: 0,
  },
  listItem: {
    paddingHorizontal: 0,
  },
  addButton: {
    marginTop: 8,
  },
});
