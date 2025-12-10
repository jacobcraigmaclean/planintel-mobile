import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Searchbar, useTheme, List, Chip, Divider, Card } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

export default function GlobalSearchScreen({ navigation }: MainStackScreenProps<'GlobalSearch'>) {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const recentSearches = [
    'Dr. Johnson',
    'Lab results',
    'Blood pressure',
    'Medications',
  ];

  const searchResults = {
    providers: [
      { id: '1', name: 'Dr. Sarah Johnson', specialty: 'Primary Care', distance: '2.3 miles' },
      { id: '2', name: 'Dr. Michael Chen', specialty: 'Cardiology', distance: '3.1 miles' },
    ],
    appointments: [
      { id: '1', title: 'Annual Checkup', provider: 'Dr. Sarah Johnson', date: '2024-02-15', time: '2:00 PM' },
      { id: '2', title: 'Follow-up Visit', provider: 'Dr. Michael Chen', date: '2024-02-20', time: '10:00 AM' },
    ],
    medications: [
      { id: '1', name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily' },
      { id: '2', name: 'Metformin', dosage: '500mg', frequency: 'Twice daily' },
    ],
    documents: [
      { id: '1', title: 'Lab Results - Lipid Panel', date: '2024-02-01', type: 'Lab' },
      { id: '2', name: 'Visit Summary - Annual Physical', date: '2024-01-15', type: 'Visit Summary' },
    ],
  };

  const filteredResults = searchQuery.length > 0 ? searchResults : null;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search appointments, providers, medications..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
          autoFocus
        />
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
      >
        {/* Recent Searches */}
        {!searchQuery && recentSearches.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                Recent Searches
              </Text>
            </View>

            <View style={styles.chipContainer}>
              {recentSearches.map((search, index) => (
                <Chip
                  key={index}
                  icon="clock-outline"
                  onPress={() => setSearchQuery(search)}
                  style={styles.chip}
                >
                  {search}
                </Chip>
              ))}
            </View>

            <Divider style={styles.divider} />

            {/* Quick Links */}
            <View style={styles.sectionHeader}>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                Quick Links
              </Text>
            </View>

            <Card style={styles.card}>
              <List.Item
                title="Find Providers"
                description="Search for healthcare providers"
                left={() => <List.Icon icon="doctor" color={theme.colors.primary} />}
                right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
                onPress={() => navigation.navigate('ProviderSearch')}
                style={styles.listItem}
              />
              <List.Item
                title="My Appointments"
                description="View scheduled appointments"
                left={() => <List.Icon icon="calendar" color={theme.colors.primary} />}
                right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
                onPress={() => navigation.navigate('Appointments')}
                style={styles.listItem}
              />
              <List.Item
                title="Medications"
                description="Manage your medications"
                left={() => <List.Icon icon="pill" color={theme.colors.primary} />}
                right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
                onPress={() => navigation.navigate('Medications')}
                style={styles.listItem}
              />
              <List.Item
                title="Health Records"
                description="Access medical documents"
                left={() => <List.Icon icon="file-document" color={theme.colors.primary} />}
                right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
                onPress={() => navigation.navigate('HealthRecords')}
                style={styles.listItem}
              />
            </Card>
          </>
        )}

        {/* Search Results */}
        {filteredResults && (
          <>
            {/* Providers Results */}
            {filteredResults.providers.length > 0 && (
              <>
                <View style={styles.sectionHeader}>
                  <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    Providers ({filteredResults.providers.length})
                  </Text>
                </View>

                {filteredResults.providers.map((provider) => (
                  <Card
                    key={provider.id}
                    style={styles.card}
                    onPress={() => navigation.navigate('ProviderDetails', { providerId: provider.id })}
                  >
                    <Card.Content>
                      <View style={styles.resultRow}>
                        <List.Icon icon="doctor" color={theme.colors.primary} />
                        <View style={{ flex: 1 }}>
                          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                            {provider.name}
                          </Text>
                          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                            {provider.specialty}
                          </Text>
                          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                            {provider.distance}
                          </Text>
                        </View>
                        <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />
                      </View>
                    </Card.Content>
                  </Card>
                ))}
              </>
            )}

            {/* Appointments Results */}
            {filteredResults.appointments.length > 0 && (
              <>
                <View style={styles.sectionHeader}>
                  <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    Appointments ({filteredResults.appointments.length})
                  </Text>
                </View>

                {filteredResults.appointments.map((appointment) => (
                  <Card
                    key={appointment.id}
                    style={styles.card}
                    onPress={() => navigation.navigate('AppointmentDetails', { appointmentId: appointment.id })}
                  >
                    <Card.Content>
                      <View style={styles.resultRow}>
                        <List.Icon icon="calendar" color={theme.colors.primary} />
                        <View style={{ flex: 1 }}>
                          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                            {appointment.title}
                          </Text>
                          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                            {appointment.provider}
                          </Text>
                          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                            {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                          </Text>
                        </View>
                        <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />
                      </View>
                    </Card.Content>
                  </Card>
                ))}
              </>
            )}

            {/* Medications Results */}
            {filteredResults.medications.length > 0 && (
              <>
                <View style={styles.sectionHeader}>
                  <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    Medications ({filteredResults.medications.length})
                  </Text>
                </View>

                {filteredResults.medications.map((medication) => (
                  <Card key={medication.id} style={styles.card}>
                    <Card.Content>
                      <View style={styles.resultRow}>
                        <List.Icon icon="pill" color={theme.colors.primary} />
                        <View style={{ flex: 1 }}>
                          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                            {medication.name}
                          </Text>
                          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                            {medication.dosage} - {medication.frequency}
                          </Text>
                        </View>
                        <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />
                      </View>
                    </Card.Content>
                  </Card>
                ))}
              </>
            )}

            {/* Documents Results */}
            {filteredResults.documents.length > 0 && (
              <>
                <View style={styles.sectionHeader}>
                  <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    Documents ({filteredResults.documents.length})
                  </Text>
                </View>

                {filteredResults.documents.map((document) => (
                  <Card key={document.id} style={styles.card}>
                    <Card.Content>
                      <View style={styles.resultRow}>
                        <List.Icon icon="file-document" color={theme.colors.primary} />
                        <View style={{ flex: 1 }}>
                          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                            {document.title}
                          </Text>
                          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                            {document.type} - {new Date(document.date).toLocaleDateString()}
                          </Text>
                        </View>
                        <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />
                      </View>
                    </Card.Content>
                  </Card>
                ))}
              </>
            )}
          </>
        )}

        {/* No Results */}
        {searchQuery.length > 0 && filteredResults &&
          Object.values(filteredResults).every(arr => arr.length === 0) && (
          <View style={styles.emptyState}>
            <List.Icon icon="magnify" color={theme.colors.onSurfaceVariant} size={64} />
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginTop: 16, fontWeight: '600' }}>
              No Results Found
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8, textAlign: 'center' }}>
              Try searching for providers, appointments, medications, or documents
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  searchbar: {
    elevation: 0,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  sectionHeader: {
    marginTop: 16,
    marginBottom: 12,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginBottom: 4,
  },
  divider: {
    marginVertical: 16,
  },
  card: {
    marginBottom: 8,
  },
  listItem: {
    paddingHorizontal: 0,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 32,
  },
});
