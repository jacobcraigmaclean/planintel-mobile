import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, List, Switch, Divider } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

export default function SettingsScreen({ navigation }: MainStackScreenProps<'Settings'>) {
  const theme = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [biometricsEnabled, setBiometricsEnabled] = React.useState(false);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Account Section */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Account
          </Text>

          <List.Item
            title="Personal Information"
            description="Name, email, phone number"
            left={() => <List.Icon icon="account" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => navigation.navigate('EditProfile')}
          />

          <List.Item
            title="Emergency Contacts"
            description="Manage emergency contact information"
            left={() => <List.Icon icon="phone-alert" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
          />
        </Card.Content>
      </Card>

      {/* Notifications Section */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Notifications
          </Text>

          <List.Item
            title="Push Notifications"
            description="Receive app notifications"
            left={() => <List.Icon icon="bell" color={theme.colors.primary} />}
            right={() => (
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
              />
            )}
          />

          <List.Item
            title="Appointment Reminders"
            description="Get reminders for upcoming appointments"
            left={() => <List.Icon icon="calendar-alert" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
          />

          <List.Item
            title="Medication Reminders"
            description="Get reminders to take medications"
            left={() => <List.Icon icon="pill" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
          />
        </Card.Content>
      </Card>

      {/* Security Section */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            Security & Privacy
          </Text>

          <List.Item
            title="Biometric Authentication"
            description="Use Face ID or fingerprint"
            left={() => <List.Icon icon="fingerprint" color={theme.colors.primary} />}
            right={() => (
              <Switch
                value={biometricsEnabled}
                onValueChange={setBiometricsEnabled}
              />
            )}
          />

          <List.Item
            title="Change Password"
            description="Update your account password"
            left={() => <List.Icon icon="lock" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
          />

          <List.Item
            title="Privacy Policy"
            description="Review our privacy policy"
            left={() => <List.Icon icon="shield-check" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
          />
        </Card.Content>
      </Card>

      {/* App Settings */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 12 }}>
            App Settings
          </Text>

          <List.Item
            title="Language"
            description="English (US)"
            left={() => <List.Icon icon="translate" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
          />

          <List.Item
            title="About"
            description="Version 1.0.0"
            left={() => <List.Icon icon="information" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
          />

          <List.Item
            title="Help & Support"
            description="Get help or contact support"
            left={() => <List.Icon icon="help-circle" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
          />
        </Card.Content>
      </Card>

      {/* Logout */}
      <Card style={styles.card}>
        <Card.Content>
          <List.Item
            title="Log Out"
            titleStyle={{ color: '#EF4444', fontWeight: '600' }}
            left={() => <List.Icon icon="logout" color="#EF4444" />}
            onPress={() => {}}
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
});
