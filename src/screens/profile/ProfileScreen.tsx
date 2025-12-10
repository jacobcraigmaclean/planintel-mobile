import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  ActivityIndicator,
  List,
  Avatar,
  Divider,
  Switch,
  Button,
  Dialog,
  Portal,
  TextInput,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';

interface UserProfile {
  id: string;
  user_id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  date_of_birth: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zip_code: string | null;
}

interface NotificationSettings {
  claim_updates: boolean;
  appointment_reminders: boolean;
  health_record_alerts: boolean;
  marketing_emails: boolean;
}

export default function ProfileScreen({ navigation }: MainStackScreenProps<'Profile'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    claim_updates: true,
    appointment_reminders: true,
    health_record_alerts: true,
    marketing_emails: false,
  });

  const [editDialogVisible, setEditDialogVisible] = useState(false);
  const [editField, setEditField] = useState<keyof UserProfile | null>(null);
  const [editValue, setEditValue] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (auth.user) {
      fetchProfile();
      loadNotificationSettings();
    }
  }, [auth.user]);

  const fetchProfile = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      // Fetch from profiles table
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', auth.user.id)
        .single();

      if (error) throw error;

      if (data) {
        setProfile(data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadNotificationSettings = async () => {
    try {
      const stored = await AsyncStorage.getItem('notification_settings');
      if (stored) {
        setNotificationSettings(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading notification settings:', error);
    }
  };

  const saveNotificationSettings = async (settings: NotificationSettings) => {
    try {
      await AsyncStorage.setItem('notification_settings', JSON.stringify(settings));
      setNotificationSettings(settings);
    } catch (error) {
      console.error('Error saving notification settings:', error);
    }
  };

  const handleEditField = (field: keyof UserProfile) => {
    setEditField(field);
    setEditValue(profile?.[field]?.toString() || '');
    setEditDialogVisible(true);
  };

  const handleSaveEdit = async () => {
    if (!auth.user?.id || !editField) return;

    try {
      setSaving(true);

      // Update profiles table
      const { error } = await supabase
        .from('profiles')
        .update({
          [editField]: editValue || null,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', auth.user.id);

      if (error) throw error;

      setProfile(prev => prev ? { ...prev, [editField]: editValue || null } : null);
      setEditDialogVisible(false);
      setEditField(null);
      setEditValue('');
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('hasSeenOnboarding');
            await supabase.auth.signOut();
          },
        },
      ]
    );
  };

  const getFieldLabel = (field: keyof UserProfile): string => {
    const labels: Record<keyof UserProfile, string> = {
      id: 'ID',
      user_id: 'User ID',
      email: 'Email',
      first_name: 'First Name',
      last_name: 'Last Name',
      phone: 'Phone Number',
      date_of_birth: 'Date of Birth',
      address: 'Address',
      city: 'City',
      state: 'State',
      zip_code: 'ZIP Code',
    };
    return labels[field];
  };

  const getInitials = () => {
    if (profile?.first_name && profile?.last_name) {
      return `${profile.first_name[0]}${profile.last_name[0]}`.toUpperCase();
    }
    if (profile?.first_name) {
      return profile.first_name[0].toUpperCase();
    }
    return profile?.email?.[0].toUpperCase() || 'U';
  };

  const getFullName = () => {
    if (profile?.first_name && profile?.last_name) {
      return `${profile.first_name} ${profile.last_name}`;
    }
    if (profile?.first_name) {
      return profile.first_name;
    }
    return 'User';
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading profile...
        </Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground }}>
          Failed to load profile
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Profile Header */}
      <Card style={styles.headerCard}>
        <Card.Content style={styles.headerContent}>
          <Avatar.Text
            size={80}
            label={getInitials()}
            style={{ backgroundColor: theme.colors.primary }}
          />
          <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold', marginTop: 16 }}>
            {getFullName()}
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
            {profile.email}
          </Text>
        </Card.Content>
      </Card>

      {/* Personal Information */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Personal Information
          </Text>

          <List.Item
            title="First Name"
            description={profile.first_name || 'Not set'}
            left={() => <List.Icon icon="account" color={theme.colors.primary} />}
            right={() => <List.Icon icon="pencil" color={theme.colors.onSurfaceVariant} />}
            onPress={() => handleEditField('first_name')}
            style={styles.listItem}
          />

          <List.Item
            title="Last Name"
            description={profile.last_name || 'Not set'}
            left={() => <List.Icon icon="account" color={theme.colors.primary} />}
            right={() => <List.Icon icon="pencil" color={theme.colors.onSurfaceVariant} />}
            onPress={() => handleEditField('last_name')}
            style={styles.listItem}
          />

          <List.Item
            title="Phone Number"
            description={profile.phone || 'Not set'}
            left={() => <List.Icon icon="phone" color={theme.colors.primary} />}
            right={() => <List.Icon icon="pencil" color={theme.colors.onSurfaceVariant} />}
            onPress={() => handleEditField('phone')}
            style={styles.listItem}
          />

          <List.Item
            title="Date of Birth"
            description={profile.date_of_birth || 'Not set'}
            left={() => <List.Icon icon="calendar" color={theme.colors.primary} />}
            right={() => <List.Icon icon="pencil" color={theme.colors.onSurfaceVariant} />}
            onPress={() => handleEditField('date_of_birth')}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      {/* Address Information */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Address
          </Text>

          <List.Item
            title="Street Address"
            description={profile.address || 'Not set'}
            left={() => <List.Icon icon="home" color={theme.colors.primary} />}
            right={() => <List.Icon icon="pencil" color={theme.colors.onSurfaceVariant} />}
            onPress={() => handleEditField('address')}
            style={styles.listItem}
          />

          <List.Item
            title="City"
            description={profile.city || 'Not set'}
            left={() => <List.Icon icon="city" color={theme.colors.primary} />}
            right={() => <List.Icon icon="pencil" color={theme.colors.onSurfaceVariant} />}
            onPress={() => handleEditField('city')}
            style={styles.listItem}
          />

          <View style={styles.row}>
            <List.Item
              title="State"
              description={profile.state || 'Not set'}
              left={() => <List.Icon icon="map" color={theme.colors.primary} />}
              right={() => <List.Icon icon="pencil" color={theme.colors.onSurfaceVariant} />}
              onPress={() => handleEditField('state')}
              style={[styles.listItem, styles.halfWidth]}
            />

            <List.Item
              title="ZIP Code"
              description={profile.zip_code || 'Not set'}
              left={() => <List.Icon icon="mailbox" color={theme.colors.primary} />}
              right={() => <List.Icon icon="pencil" color={theme.colors.onSurfaceVariant} />}
              onPress={() => handleEditField('zip_code')}
              style={[styles.listItem, styles.halfWidth]}
            />
          </View>
        </Card.Content>
      </Card>

      {/* Notification Settings */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Notifications
          </Text>

          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                Claim Updates
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Get notified about claim status changes
              </Text>
            </View>
            <Switch
              value={notificationSettings.claim_updates}
              onValueChange={(value) =>
                saveNotificationSettings({ ...notificationSettings, claim_updates: value })
              }
              color={theme.colors.primary}
            />
          </View>

          <Divider style={styles.settingDivider} />

          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                Appointment Reminders
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Receive reminders for upcoming appointments
              </Text>
            </View>
            <Switch
              value={notificationSettings.appointment_reminders}
              onValueChange={(value) =>
                saveNotificationSettings({ ...notificationSettings, appointment_reminders: value })
              }
              color={theme.colors.primary}
            />
          </View>

          <Divider style={styles.settingDivider} />

          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                Health Record Alerts
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Get notified when new records are available
              </Text>
            </View>
            <Switch
              value={notificationSettings.health_record_alerts}
              onValueChange={(value) =>
                saveNotificationSettings({ ...notificationSettings, health_record_alerts: value })
              }
              color={theme.colors.primary}
            />
          </View>

          <Divider style={styles.settingDivider} />

          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                Marketing Emails
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Receive promotional emails and offers
              </Text>
            </View>
            <Switch
              value={notificationSettings.marketing_emails}
              onValueChange={(value) =>
                saveNotificationSettings({ ...notificationSettings, marketing_emails: value })
              }
              color={theme.colors.primary}
            />
          </View>
        </Card.Content>
      </Card>

      {/* App Information */}
      <Card style={styles.section}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            About
          </Text>

          <List.Item
            title="App Version"
            description="1.0.0"
            left={() => <List.Icon icon="information" color={theme.colors.primary} />}
            style={styles.listItem}
          />

          <List.Item
            title="Privacy Policy"
            left={() => <List.Icon icon="shield-check" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
            style={styles.listItem}
          />

          <List.Item
            title="Terms of Service"
            left={() => <List.Icon icon="file-document" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
            style={styles.listItem}
          />

          <List.Item
            title="Help & Support"
            left={() => <List.Icon icon="help-circle" color={theme.colors.primary} />}
            right={() => <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} />}
            onPress={() => {}}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      {/* Sign Out Button */}
      <Button
        mode="outlined"
        onPress={handleSignOut}
        style={styles.signOutButton}
        contentStyle={styles.buttonContent}
        textColor={theme.colors.error}
        icon="logout"
      >
        Sign Out
      </Button>

      {/* Edit Dialog */}
      <Portal>
        <Dialog visible={editDialogVisible} onDismiss={() => setEditDialogVisible(false)}>
          <Dialog.Title>Edit {editField && getFieldLabel(editField)}</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label={editField ? getFieldLabel(editField) : ''}
              value={editValue}
              onChangeText={setEditValue}
              mode="outlined"
              autoFocus
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setEditDialogVisible(false)}>Cancel</Button>
            <Button onPress={handleSaveEdit} loading={saving} disabled={saving}>
              Save
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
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
  headerContent: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 8,
  },
  listItem: {
    paddingHorizontal: 0,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  halfWidth: {
    flex: 1,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  settingDivider: {
    marginVertical: 8,
  },
  signOutButton: {
    marginTop: 8,
    marginBottom: 16,
    borderColor: '#EF4444',
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
