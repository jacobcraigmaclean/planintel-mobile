import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, List } from 'react-native-paper';
import type { RecordsStackScreenProps } from '../../navigation/types';

export default function RecordsMenuScreen({ navigation }: RecordsStackScreenProps<'RecordsMenu'>) {
  const theme = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Header Card */}
      <Card style={styles.headerCard}>
        <Card.Content>
          <View style={styles.headerContent}>
            <List.Icon icon="folder-heart" color={theme.colors.primary} size={48} />
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
                Health Records
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                Access all your health information in one place
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Quick Access Section */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Quick Access
          </Text>

          <List.Item
            title="Insurance Cards"
            description="View your medical, dental, and vision insurance"
            left={() => <List.Icon icon="card-account-details" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('Insurance')}
            style={styles.listItem}
          />

          <List.Item
            title="Documents"
            description="Medical records, lab results, and imaging"
            left={() => <List.Icon icon="file-document-multiple" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('Documents')}
            style={styles.listItem}
          />

          <List.Item
            title="Immunizations"
            description="Vaccination history and records"
            left={() => <List.Icon icon="needle" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('Immunizations')}
            style={styles.listItem}
          />

          <List.Item
            title="Medications"
            description="Current and past medications"
            left={() => <List.Icon icon="pill" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('Medications')}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      {/* Health Information Section */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Health Information
          </Text>

          <List.Item
            title="Allergies"
            description="Known allergies and reactions"
            left={() => <List.Icon icon="alert-circle" color="#EF4444" />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('Allergies')}
            style={styles.listItem}
          />

          <List.Item
            title="Family History"
            description="Family health conditions and genetic risks"
            left={() => <List.Icon icon="family-tree" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('FamilyHistory')}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      {/* Statistics Card */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 16 }}>
            Your Records Summary
          </Text>

          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text variant="headlineMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                24
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                Documents
              </Text>
            </View>

            <View style={styles.statItem}>
              <Text variant="headlineMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                15
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                Immunizations
              </Text>
            </View>

            <View style={styles.statItem}>
              <Text variant="headlineMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                3
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                Medications
              </Text>
            </View>

            <View style={styles.statItem}>
              <Text variant="headlineMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                2
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                Allergies
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Privacy Notice */}
      <Card style={styles.privacyCard}>
        <Card.Content>
          <View style={styles.privacyContent}>
            <List.Icon icon="shield-lock" color={theme.colors.primary} size={32} />
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text variant="titleSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                Your Privacy is Protected
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                Your health records are encrypted and stored securely. We never share your information without your explicit consent.
              </Text>
            </View>
          </View>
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
    marginBottom: 24,
    backgroundColor: '#F3F4F6',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  card: {
    marginBottom: 16,
  },
  listItem: {
    paddingVertical: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  statItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#F3F4F6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  privacyCard: {
    marginTop: 8,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  privacyContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
