import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Linking } from 'react-native';
import { Text, Card, useTheme, List, Button, Chip, SegmentedButtons, Searchbar } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

export default function EmergencyCareFinderScreen({ navigation }: MainStackScreenProps<'EmergencyCareFinder'>) {
  const theme = useTheme();
  const [careType, setCareType] = useState('urgent');
  const [searchQuery, setSearchQuery] = useState('');

  const facilities = {
    urgent: [
      {
        id: '1',
        name: 'CityMD Urgent Care - Downtown',
        address: '123 Main St, Los Angeles, CA 90001',
        distance: '0.8 miles',
        waitTime: '15-25 min',
        phone: '(555) 123-4567',
        hours: '8:00 AM - 10:00 PM',
        rating: 4.5,
        acceptsInsurance: true,
        services: ['X-Ray', 'Lab Tests', 'Minor Surgery'],
      },
      {
        id: '2',
        name: 'Urgent Care Plus - West Side',
        address: '456 Oak Ave, Los Angeles, CA 90002',
        distance: '1.2 miles',
        waitTime: '30-40 min',
        phone: '(555) 234-5678',
        hours: '7:00 AM - 11:00 PM',
        rating: 4.3,
        acceptsInsurance: true,
        services: ['X-Ray', 'Lab Tests', 'Stitches'],
      },
      {
        id: '3',
        name: 'NextCare Urgent Care',
        address: '789 Elm St, Los Angeles, CA 90003',
        distance: '2.1 miles',
        waitTime: '20-30 min',
        phone: '(555) 345-6789',
        hours: '8:00 AM - 8:00 PM',
        rating: 4.7,
        acceptsInsurance: true,
        services: ['X-Ray', 'Lab Tests', 'IV Therapy'],
      },
    ],
    emergency: [
      {
        id: '1',
        name: 'UCLA Medical Center - ER',
        address: '100 Medical Plaza, Los Angeles, CA 90024',
        distance: '3.5 miles',
        waitTime: '45-60 min',
        phone: '(555) 911-1111',
        hours: '24/7',
        rating: 4.8,
        traumaLevel: 'Level I',
        services: ['Trauma Care', 'Cardiac Care', 'Stroke Center', 'Pediatric ER'],
      },
      {
        id: '2',
        name: 'Cedars-Sinai Medical Center - ER',
        address: '8700 Beverly Blvd, Los Angeles, CA 90048',
        distance: '4.2 miles',
        waitTime: '50-70 min',
        phone: '(555) 911-2222',
        hours: '24/7',
        rating: 4.9,
        traumaLevel: 'Level I',
        services: ['Trauma Care', 'Burn Center', 'Cardiac Care', 'Stroke Center'],
      },
      {
        id: '3',
        name: 'USC Medical Center - ER',
        address: '1500 San Pablo St, Los Angeles, CA 90033',
        distance: '5.8 miles',
        waitTime: '60-90 min',
        phone: '(555) 911-3333',
        hours: '24/7',
        rating: 4.6,
        traumaLevel: 'Level I',
        services: ['Trauma Care', 'Cardiac Care', 'Pediatric ER'],
      },
    ],
  };

  const currentFacilities = careType === 'urgent' ? facilities.urgent : facilities.emergency;
  const filteredFacilities = currentFacilities.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const makeCall = (phone: string) => {
    const phoneNumber = phone.replace(/[^0-9]/g, '');
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const getDirections = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    Linking.openURL(`maps://app?daddr=${encodedAddress}`);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Emergency Alert */}
      <Card style={[styles.card, { backgroundColor: '#FEE2E2', borderWidth: 2, borderColor: '#DC2626' }]}>
        <Card.Content>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <List.Icon icon="alert-octagon" color="#DC2626" size={32} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text variant="titleSmall" style={{ color: '#DC2626', fontWeight: '600' }}>
                Life-Threatening Emergency?
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurface, marginTop: 4, marginBottom: 12 }}>
                If this is a life-threatening emergency, call 911 immediately
              </Text>
              <Button
                mode="contained"
                onPress={() => makeCall('911')}
                style={{ backgroundColor: '#DC2626' }}
                icon="phone"
                labelStyle={{ color: '#fff' }}
              >
                Call 911
              </Button>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Header */}
      <Card style={styles.headerCard}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
            Find Care Near You
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Locate urgent care centers and emergency rooms
          </Text>
        </Card.Content>
      </Card>

      {/* Search */}
      <Searchbar
        placeholder="Search facilities..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      {/* Care Type Filter */}
      <SegmentedButtons
        value={careType}
        onValueChange={setCareType}
        buttons={[
          { value: 'urgent', label: 'Urgent Care', icon: 'hospital-marker' },
          { value: 'emergency', label: 'Emergency Rooms', icon: 'ambulance' },
        ]}
        style={styles.segmentedButtons}
      />

      {/* Info Card */}
      <Card style={[styles.card, { backgroundColor: theme.colors.primaryContainer }]}>
        <Card.Content>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <List.Icon icon="information" color={theme.colors.primary} size={24} />
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>
                {careType === 'urgent'
                  ? 'Urgent care centers treat non-life-threatening conditions like sprains, minor cuts, flu symptoms, and infections.'
                  : 'Emergency rooms provide 24/7 care for serious, life-threatening conditions like chest pain, severe bleeding, stroke symptoms, and major injuries.'}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Facilities List */}
      <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
        Nearby Facilities ({filteredFacilities.length})
      </Text>

      {filteredFacilities.map((facility) => (
        <Card key={facility.id} style={styles.card}>
          <Card.Content>
            <View style={styles.facilityHeader}>
              <View style={{ flex: 1 }}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  {facility.name}
                </Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  {facility.address}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Chip
                  style={{ backgroundColor: theme.colors.primaryContainer }}
                  textStyle={{ color: theme.colors.primary, fontSize: 10, fontWeight: '600' }}
                  icon="map-marker"
                >
                  {facility.distance}
                </Chip>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                  <List.Icon icon="star" color="#F59E0B" size={16} style={{ margin: 0 }} />
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginLeft: 2 }}>
                    {facility.rating}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.details}>
              <View style={styles.detailRow}>
                <List.Icon icon="clock-outline" color={theme.colors.onSurfaceVariant} style={styles.icon} />
                <View style={{ flex: 1 }}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    Wait Time: {facility.waitTime}
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Hours: {facility.hours}
                  </Text>
                </View>
              </View>

              {'traumaLevel' in facility && (
                <View style={styles.detailRow}>
                  <List.Icon icon="hospital" color={theme.colors.onSurfaceVariant} style={styles.icon} />
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                    {facility.traumaLevel} Trauma Center
                  </Text>
                </View>
              )}

              {facility.services && (
                <View style={styles.detailRow}>
                  <List.Icon icon="medical-bag" color={theme.colors.onSurfaceVariant} style={styles.icon} />
                  <View style={{ flex: 1 }}>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                      Services:
                    </Text>
                    <View style={styles.servicesContainer}>
                      {facility.services.slice(0, 3).map((service, index) => (
                        <Chip
                          key={index}
                          style={styles.serviceChip}
                          textStyle={{ fontSize: 10 }}
                        >
                          {service}
                        </Chip>
                      ))}
                    </View>
                  </View>
                </View>
              )}

              {'acceptsInsurance' in facility && facility.acceptsInsurance && (
                <View style={styles.detailRow}>
                  <List.Icon icon="check-circle" color="#10B981" style={styles.icon} />
                  <Text variant="bodySmall" style={{ color: '#10B981', fontWeight: '600' }}>
                    Accepts Your Insurance
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.actionButtons}>
              <Button
                mode="outlined"
                onPress={() => makeCall(facility.phone)}
                style={[styles.actionButton, { flex: 1, marginRight: 8 }]}
                icon="phone"
              >
                Call
              </Button>
              <Button
                mode="contained"
                onPress={() => getDirections(facility.address)}
                style={[styles.actionButton, { flex: 1 }]}
                icon="directions"
              >
                Directions
              </Button>
            </View>
          </Card.Content>
        </Card>
      ))}

      {/* Emergency Contacts */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Emergency Contacts
          </Text>

          <List.Item
            title="Poison Control"
            description="1-800-222-1222"
            left={() => <List.Icon icon="skull" color={theme.colors.primary} />}
            right={() => <List.Icon icon="phone" color={theme.colors.onSurfaceVariant} />}
            onPress={() => makeCall('1-800-222-1222')}
            style={styles.listItem}
          />

          <List.Item
            title="Suicide & Crisis Lifeline"
            description="988"
            left={() => <List.Icon icon="heart-pulse" color={theme.colors.primary} />}
            right={() => <List.Icon icon="phone" color={theme.colors.onSurfaceVariant} />}
            onPress={() => makeCall('988')}
            style={styles.listItem}
          />

          <List.Item
            title="Nurse Advice Line"
            description="1-800-NURSE-4U"
            left={() => <List.Icon icon="phone-in-talk" color={theme.colors.primary} />}
            right={() => <List.Icon icon="phone" color={theme.colors.onSurfaceVariant} />}
            onPress={() => makeCall('1-800-687-7348')}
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
  card: {
    marginBottom: 16,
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
  facilityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  details: {
    marginTop: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  icon: {
    margin: 0,
    marginRight: 8,
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 4,
  },
  serviceChip: {
    height: 24,
    marginBottom: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 12,
  },
  actionButton: {
    marginTop: 0,
  },
  listItem: {
    paddingHorizontal: 0,
  },
});
