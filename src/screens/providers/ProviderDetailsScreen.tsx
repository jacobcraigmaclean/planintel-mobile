import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Linking } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  ActivityIndicator,
  List,
  Button,
  Chip,
  Divider,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import type { MainStackScreenProps } from '../../navigation/types';

interface Provider {
  id: string;
  name: string;
  specialty: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  phone: string;
  email: string | null;
  rating: number | null;
  accepts_new_patients: boolean;
  network_tier: string | null;
  bio: string | null;
  years_experience: number | null;
  languages: string[] | null;
  office_hours: any | null;
}

export default function ProviderDetailsScreen({ route, navigation }: MainStackScreenProps<'ProviderDetails'>) {
  const theme = useTheme();
  const { providerId } = route.params;
  const [provider, setProvider] = useState<Provider | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProviderDetails();
  }, [providerId]);

  const fetchProviderDetails = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('healthcare_providers')
        .select('*')
        .eq('id', providerId)
        .single();

      if (error) throw error;
      setProvider(data);
    } catch (error) {
      console.error('Error fetching provider details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCall = () => {
    if (provider?.phone) {
      Linking.openURL(`tel:${provider.phone}`);
    }
  };

  const handleEmail = () => {
    if (provider?.email) {
      Linking.openURL(`mailto:${provider.email}`);
    }
  };

  const handleDirections = () => {
    if (provider) {
      const address = `${provider.address}, ${provider.city}, ${provider.state} ${provider.zip_code}`;
      const url = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
      Linking.openURL(url);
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
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground }}>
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
      {/* Header Card */}
      <Card style={styles.headerCard}>
        <Card.Content>
          <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
            {provider.name}
          </Text>
          <Text variant="titleMedium" style={{ color: theme.colors.primary, marginTop: 4 }}>
            {provider.specialty}
          </Text>

          {provider.rating && (
            <View style={styles.ratingContainer}>
              <List.Icon icon="star" color="#FFA500" style={styles.starIcon} />
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                {provider.rating.toFixed(1)} / 5.0
              </Text>
            </View>
          )}

          <View style={styles.badges}>
            {provider.accepts_new_patients && (
              <Chip
                icon="check-circle"
                style={[styles.badge, { backgroundColor: '#10B98120' }]}
                textStyle={{ color: '#10B981' }}
              >
                Accepting Patients
              </Chip>
            )}
            {provider.network_tier && (
              <Chip
                style={[styles.badge, { backgroundColor: theme.colors.tertiaryContainer }]}
                textStyle={{ color: theme.colors.tertiary }}
              >
                {provider.network_tier} Network
              </Chip>
            )}
          </View>
        </Card.Content>
      </Card>

      {/* Bio */}
      {provider.bio && (
        <Card style={styles.section}>
          <Card.Content>
            <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              About
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              {provider.bio}
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Contact Info */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Contact Information
          </Text>

          <List.Item
            title="Phone"
            description={provider.phone}
            left={() => <List.Icon icon="phone" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={handleCall}
            style={styles.listItem}
          />

          {provider.email && (
            <List.Item
              title="Email"
              description={provider.email}
              left={() => <List.Icon icon="email" color={theme.colors.primary} />}
              right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
              onPress={handleEmail}
              style={styles.listItem}
            />
          )}

          <List.Item
            title="Address"
            description={`${provider.address}\n${provider.city}, ${provider.state} ${provider.zip_code}`}
            left={() => <List.Icon icon="map-marker" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={handleDirections}
            style={styles.listItem}
            descriptionNumberOfLines={2}
          />
        </Card.Content>
      </Card>

      {/* Additional Info */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Additional Information
          </Text>

          {provider.years_experience && (
            <View style={styles.infoRow}>
              <List.Icon icon="school" color={theme.colors.onSurfaceVariant} />
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Experience
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                  {provider.years_experience} years
                </Text>
              </View>
            </View>
          )}

          {provider.languages && provider.languages.length > 0 && (
            <View style={styles.infoRow}>
              <List.Icon icon="translate" color={theme.colors.onSurfaceVariant} />
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Languages
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                  {provider.languages.join(', ')}
                </Text>
              </View>
            </View>
          )}

          {provider.office_hours && (
            <View style={styles.infoRow}>
              <List.Icon icon="clock-outline" color={theme.colors.onSurfaceVariant} />
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Office Hours
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                  {typeof provider.office_hours === 'string'
                    ? provider.office_hours
                    : JSON.stringify(provider.office_hours)}
                </Text>
              </View>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <Button
          mode="contained"
          icon="phone"
          onPress={handleCall}
          style={styles.actionButton}
          contentStyle={styles.buttonContent}
        >
          Call
        </Button>
        <Button
          mode="outlined"
          icon="map-marker"
          onPress={handleDirections}
          style={styles.actionButton}
          contentStyle={styles.buttonContent}
        >
          Directions
        </Button>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCard: {
    marginBottom: 16,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  starIcon: {
    margin: 0,
    marginRight: -4,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  badge: {
    alignSelf: 'flex-start',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
  },
  listItem: {
    paddingHorizontal: 0,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
