import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, Button, Divider } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { CareStackScreenProps } from '../../navigation/types';

interface Provider {
  id: string;
  name: string;
  specialty: string;
  facility: string;
  address: string;
  phone: string;
  fax?: string;
  email?: string;
  website?: string;
  distance: string;
  rating: number;
  total_reviews: number;
  accepting_new_patients: boolean;
  next_available: string;
  in_network: boolean;
  languages: string[];
  education: string[];
  board_certifications: string[];
  years_experience: number;
  office_hours: {
    day: string;
    hours: string;
  }[];
  services: string[];
}

export default function ProviderDetailsScreen({ navigation, route }: CareStackScreenProps<'ProviderDetails'>) {
  const { providerId } = route.params;
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [provider, setProvider] = useState<Provider | null>(null);

  useEffect(() => {
    if (auth.user) {
      fetchProvider();
    }
  }, [auth.user, providerId]);

  const fetchProvider = async () => {
    try {
      setLoading(true);

      // Mock data for now - in real app, would fetch from Supabase
      const mockProviders: Record<string, Provider> = {
        '1': {
          id: '1',
          name: 'Dr. Sarah Johnson',
          specialty: 'Primary Care Physician',
          facility: 'Main Street Medical Center',
          address: '123 Main St, Los Angeles, CA 90001',
          phone: '(555) 123-4567',
          fax: '(555) 123-4568',
          email: 'dr.johnson@mainstreetmedical.com',
          website: 'www.mainstreetmedical.com',
          distance: '1.2 miles',
          rating: 4.8,
          total_reviews: 247,
          accepting_new_patients: true,
          next_available: '2025-01-10',
          in_network: true,
          languages: ['English', 'Spanish'],
          education: [
            'MD - UCLA School of Medicine',
            'Residency - Cedars-Sinai Medical Center',
          ],
          board_certifications: [
            'American Board of Family Medicine',
            'American Board of Internal Medicine',
          ],
          years_experience: 15,
          office_hours: [
            { day: 'Monday', hours: '8:00 AM - 5:00 PM' },
            { day: 'Tuesday', hours: '8:00 AM - 5:00 PM' },
            { day: 'Wednesday', hours: '8:00 AM - 5:00 PM' },
            { day: 'Thursday', hours: '8:00 AM - 5:00 PM' },
            { day: 'Friday', hours: '8:00 AM - 3:00 PM' },
          ],
          services: [
            'Annual Physical Exams',
            'Chronic Disease Management',
            'Preventive Care',
            'Vaccinations',
            'Minor Procedures',
          ],
        },
        '2': {
          id: '2',
          name: 'Dr. Emily Rodriguez',
          specialty: 'Dermatologist',
          facility: 'Skin Care Clinic',
          address: '456 Oak Ave, Los Angeles, CA 90002',
          phone: '(555) 234-5678',
          email: 'dr.rodriguez@skincareclinic.com',
          distance: '2.5 miles',
          rating: 4.9,
          total_reviews: 189,
          accepting_new_patients: true,
          next_available: '2025-01-08',
          in_network: true,
          languages: ['English', 'Spanish', 'Portuguese'],
          education: [
            'MD - Stanford University School of Medicine',
            'Dermatology Residency - UCSF Medical Center',
          ],
          board_certifications: [
            'American Board of Dermatology',
          ],
          years_experience: 12,
          office_hours: [
            { day: 'Monday', hours: '9:00 AM - 6:00 PM' },
            { day: 'Tuesday', hours: '9:00 AM - 6:00 PM' },
            { day: 'Wednesday', hours: '9:00 AM - 6:00 PM' },
            { day: 'Thursday', hours: '9:00 AM - 6:00 PM' },
            { day: 'Friday', hours: '9:00 AM - 4:00 PM' },
            { day: 'Saturday', hours: '10:00 AM - 2:00 PM' },
          ],
          services: [
            'Skin Cancer Screening',
            'Acne Treatment',
            'Cosmetic Dermatology',
            'Laser Treatments',
            'Mole Removal',
          ],
        },
      };

      const fetchedProvider = mockProviders[providerId];
      if (fetchedProvider) {
        setProvider(fetchedProvider);
      }
    } catch (error) {
      console.error('Error fetching provider:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleBookAppointment = () => {
    navigation.navigate('BookAppointment', {});
  };

  const handleCallProvider = () => {
    if (provider?.phone) {
      Alert.alert('Call Provider', `Calling ${provider.phone}`);
    }
  };

  const handleDirections = () => {
    if (provider?.address) {
      Alert.alert('Directions', `Opening maps to:\n${provider.address}`);
    }
  };

  const handleWebsite = () => {
    if (provider?.website) {
      Alert.alert('Website', `Opening:\n${provider.website}`);
    }
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading provider details...
        </Text>
      </View>
    );
  }

  if (!provider) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <List.Icon icon="doctor" color={theme.colors.onSurfaceVariant} size={64} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, marginTop: 16 }}>
          Provider not found
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Provider Header */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
            {provider.name}
          </Text>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
            {provider.specialty}
          </Text>

          <View style={styles.ratingSection}>
            <View style={styles.ratingContainer}>
              <List.Icon icon="star" color="#F59E0B" style={{ margin: 0, marginRight: 4 }} />
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {provider.rating.toFixed(1)}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginLeft: 8 }}>
                ({provider.total_reviews} reviews)
              </Text>
            </View>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              {provider.years_experience} years experience
            </Text>
          </View>

          <View style={styles.chipsContainer}>
            {provider.in_network && (
              <Chip
                style={{ backgroundColor: '#10B98120' }}
                textStyle={{ color: '#10B981', fontSize: 11, fontWeight: '600' }}
              >
                IN NETWORK
              </Chip>
            )}
            {provider.accepting_new_patients && (
              <Chip
                style={{ backgroundColor: `${theme.colors.primary}20` }}
                textStyle={{ color: theme.colors.primary, fontSize: 11, fontWeight: '600' }}
              >
                ACCEPTING NEW PATIENTS
              </Chip>
            )}
          </View>
        </Card.Content>
      </Card>

      {/* Contact Information */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Contact Information
          </Text>

          <View style={styles.infoRow}>
            <List.Icon icon="hospital-building" color={theme.colors.primary} style={styles.infoIcon} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                {provider.facility}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                {provider.address}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.primary, marginTop: 2 }}>
                {provider.distance} away
              </Text>
            </View>
            <Button mode="text" onPress={handleDirections}>
              Directions
            </Button>
          </View>

          <Divider style={styles.divider} />

          <View style={styles.infoRow}>
            <List.Icon icon="phone" color={theme.colors.primary} style={styles.infoIcon} />
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
              {provider.phone}
            </Text>
            <Button mode="text" onPress={handleCallProvider}>
              Call
            </Button>
          </View>

          {provider.email && (
            <View style={styles.infoRow}>
              <List.Icon icon="email" color={theme.colors.primary} style={styles.infoIcon} />
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                {provider.email}
              </Text>
            </View>
          )}

          {provider.website && (
            <View style={styles.infoRow}>
              <List.Icon icon="web" color={theme.colors.primary} style={styles.infoIcon} />
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                {provider.website}
              </Text>
              <Button mode="text" onPress={handleWebsite}>
                Visit
              </Button>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Availability */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 8 }}>
            Next Available Appointment
          </Text>
          <Text variant="bodyLarge" style={{ color: theme.colors.primary, fontWeight: '600' }}>
            {formatDate(provider.next_available)}
          </Text>
        </Card.Content>
      </Card>

      {/* Office Hours */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Office Hours
          </Text>
          {provider.office_hours.map((schedule) => (
            <View key={schedule.day} style={styles.scheduleRow}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', width: 100 }}>
                {schedule.day}
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
                {schedule.hours}
              </Text>
            </View>
          ))}
        </Card.Content>
      </Card>

      {/* Education & Certifications */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Education & Certifications
          </Text>

          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, fontWeight: '600', marginBottom: 8 }}>
            EDUCATION
          </Text>
          {provider.education.map((edu, index) => (
            <View key={index} style={styles.listItem}>
              <List.Icon icon="school" color={theme.colors.onSurfaceVariant} style={styles.listIcon} />
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                {edu}
              </Text>
            </View>
          ))}

          <Divider style={styles.divider} />

          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, fontWeight: '600', marginBottom: 8 }}>
            BOARD CERTIFICATIONS
          </Text>
          {provider.board_certifications.map((cert, index) => (
            <View key={index} style={styles.listItem}>
              <List.Icon icon="certificate" color={theme.colors.onSurfaceVariant} style={styles.listIcon} />
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                {cert}
              </Text>
            </View>
          ))}
        </Card.Content>
      </Card>

      {/* Languages */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Languages Spoken
          </Text>
          <View style={styles.chipsContainer}>
            {provider.languages.map((language) => (
              <Chip key={language} style={{ backgroundColor: '#F3F4F6' }}>
                {language}
              </Chip>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Services */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Services Offered
          </Text>
          {provider.services.map((service, index) => (
            <View key={index} style={styles.listItem}>
              <List.Icon icon="check-circle" color={theme.colors.primary} style={styles.listIcon} />
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                {service}
              </Text>
            </View>
          ))}
        </Card.Content>
      </Card>

      {/* Book Appointment Button */}
      <Button
        mode="contained"
        icon="calendar-check"
        onPress={handleBookAppointment}
        style={styles.bookButton}
        contentStyle={styles.buttonContent}
      >
        Book Appointment
      </Button>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    marginBottom: 16,
  },
  ratingSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoIcon: {
    margin: 0,
    marginRight: 8,
  },
  divider: {
    marginVertical: 12,
  },
  scheduleRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  listIcon: {
    margin: 0,
    marginRight: 8,
  },
  bookButton: {
    marginTop: 8,
    marginBottom: 16,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
