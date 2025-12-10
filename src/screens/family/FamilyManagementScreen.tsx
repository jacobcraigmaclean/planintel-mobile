import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  ActivityIndicator,
  Button,
  List,
  Chip,
  Divider,
  SegmentedButtons,
  Avatar,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';

interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  date_of_birth: string;
  has_insurance: boolean;
  avatar_url: string | null;
}

interface Dependent {
  id: string;
  name: string;
  date_of_birth: string;
  relationship: string;
  insurance_plan: string;
  status: 'active' | 'inactive';
}

interface Caregiver {
  id: string;
  name: string;
  email: string;
  phone: string;
  permissions: string[];
  status: 'active' | 'pending' | 'revoked';
  invited_date: string;
}

export default function FamilyManagementScreen({
  navigation,
}: MainStackScreenProps<'FamilyManagement'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<'family' | 'dependents' | 'caregivers'>('family');
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [dependents, setDependents] = useState<Dependent[]>([]);
  const [caregivers, setCaregivers] = useState<Caregiver[]>([]);

  useEffect(() => {
    if (auth.user) {
      fetchData();
    }
  }, [auth.user, selectedTab]);

  const fetchData = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      if (selectedTab === 'family') {
        const { data: familyData } = await supabase
          .from('family_members')
          .select('*')
          .eq('user_id', auth.user.id);

        if (familyData) {
          setFamilyMembers(familyData);
        }
      } else if (selectedTab === 'dependents') {
        const { data: dependentsData } = await supabase
          .from('dependents')
          .select('*')
          .eq('user_id', auth.user.id);

        if (dependentsData) {
          setDependents(dependentsData);
        }
      } else if (selectedTab === 'caregivers') {
        const { data: caregiversData } = await supabase
          .from('caregivers')
          .select('*')
          .eq('user_id', auth.user.id);

        if (caregiversData) {
          setCaregivers(caregiversData);
        }
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#10B981';
      case 'pending':
        return '#F59E0B';
      case 'inactive':
      case 'revoked':
        return '#EF4444';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const renderFamilyTab = () => {
    if (familyMembers.length === 0) {
      return (
        <Card style={styles.emptyCard}>
          <Card.Content style={{ alignItems: 'center', paddingVertical: 32 }}>
            <Text variant="titleMedium" style={{ marginBottom: 8 }}>
              No Family Members
            </Text>
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 16 }}
            >
              Add family members to manage their healthcare together
            </Text>
            <Button mode="contained">Add Family Member</Button>
          </Card.Content>
        </Card>
      );
    }

    return (
      <View>
        <Text variant="titleMedium" style={{ marginBottom: 12, fontWeight: '600' }}>
          Family Members
        </Text>
        {familyMembers.map((member) => (
          <Card key={member.id} style={styles.memberCard}>
            <Card.Content>
              <View style={styles.memberHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <Avatar.Text
                    size={48}
                    label={member.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                    style={{ backgroundColor: theme.colors.primaryContainer }}
                  />
                  <View style={{ marginLeft: 12, flex: 1 }}>
                    <Text variant="titleMedium" style={{ fontWeight: '600' }}>
                      {member.name}
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                      {member.relationship} • {calculateAge(member.date_of_birth)} years old
                    </Text>
                  </View>
                </View>
                {member.has_insurance && (
                  <Chip mode="flat" style={{ backgroundColor: theme.colors.primaryContainer }}>
                    Insured
                  </Chip>
                )}
              </View>

              <Divider style={{ marginVertical: 12 }} />

              <View style={styles.memberActions}>
                <Button mode="outlined" style={{ flex: 1 }}>
                  View Profile
                </Button>
                <Button mode="outlined" style={{ flex: 1 }}>
                  Health Records
                </Button>
              </View>
            </Card.Content>
          </Card>
        ))}

        <Button mode="contained" icon="plus" style={{ marginTop: 8 }}>
          Add Family Member
        </Button>
      </View>
    );
  };

  const renderDependentsTab = () => {
    if (dependents.length === 0) {
      return (
        <Card style={styles.emptyCard}>
          <Card.Content style={{ alignItems: 'center', paddingVertical: 32 }}>
            <Text variant="titleMedium" style={{ marginBottom: 8 }}>
              No Dependents
            </Text>
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 16 }}
            >
              Add dependents covered under your insurance plan
            </Text>
            <Button mode="contained">Add Dependent</Button>
          </Card.Content>
        </Card>
      );
    }

    return (
      <View>
        <Text variant="titleMedium" style={{ marginBottom: 12, fontWeight: '600' }}>
          Insurance Dependents
        </Text>
        {dependents.map((dependent) => (
          <Card key={dependent.id} style={styles.dependentCard}>
            <Card.Content>
              <View style={styles.dependentHeader}>
                <View style={{ flex: 1 }}>
                  <Text variant="titleMedium" style={{ fontWeight: '600' }}>
                    {dependent.name}
                  </Text>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                    {dependent.relationship} • {calculateAge(dependent.date_of_birth)} years old
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                    Plan: {dependent.insurance_plan}
                  </Text>
                </View>
                <Chip
                  mode="flat"
                  style={{ backgroundColor: `${getStatusColor(dependent.status)}20` }}
                  textStyle={{ color: getStatusColor(dependent.status) }}
                >
                  {dependent.status.charAt(0).toUpperCase() + dependent.status.slice(1)}
                </Chip>
              </View>

              <View style={styles.dependentActions}>
                <Button mode="outlined" style={{ flex: 1 }}>
                  View Coverage
                </Button>
                <Button mode="outlined" style={{ flex: 1 }}>
                  Manage
                </Button>
              </View>
            </Card.Content>
          </Card>
        ))}

        <Button mode="contained" icon="plus" style={{ marginTop: 8 }}>
          Add Dependent
        </Button>
      </View>
    );
  };

  const renderCaregiversTab = () => {
    if (caregivers.length === 0) {
      return (
        <Card style={styles.emptyCard}>
          <Card.Content style={{ alignItems: 'center', paddingVertical: 32 }}>
            <Text variant="titleMedium" style={{ marginBottom: 8 }}>
              No Caregivers
            </Text>
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 16 }}
            >
              Invite caregivers to help manage your healthcare
            </Text>
            <Button mode="contained">Invite Caregiver</Button>
          </Card.Content>
        </Card>
      );
    }

    return (
      <View>
        <Text variant="titleMedium" style={{ marginBottom: 12, fontWeight: '600' }}>
          Authorized Caregivers
        </Text>
        {caregivers.map((caregiver) => (
          <Card key={caregiver.id} style={styles.caregiverCard}>
            <Card.Content>
              <View style={styles.caregiverHeader}>
                <View style={{ flex: 1 }}>
                  <Text variant="titleMedium" style={{ fontWeight: '600' }}>
                    {caregiver.name}
                  </Text>
                  <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                    {caregiver.email}
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    {caregiver.phone}
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                    Invited {new Date(caregiver.invited_date).toLocaleDateString()}
                  </Text>
                </View>
                <Chip
                  mode="flat"
                  style={{ backgroundColor: `${getStatusColor(caregiver.status)}20` }}
                  textStyle={{ color: getStatusColor(caregiver.status) }}
                >
                  {caregiver.status.charAt(0).toUpperCase() + caregiver.status.slice(1)}
                </Chip>
              </View>

              <Divider style={{ marginVertical: 12 }} />

              <View style={styles.permissionsSection}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
                  Permissions:
                </Text>
                <View style={styles.permissionsList}>
                  {caregiver.permissions.map((permission, index) => (
                    <Chip key={index} mode="outlined" compact style={styles.permissionChip}>
                      {permission}
                    </Chip>
                  ))}
                </View>
              </View>

              <View style={styles.caregiverActions}>
                <Button mode="outlined" style={{ flex: 1 }}>
                  Edit Permissions
                </Button>
                <Button mode="outlined" style={{ flex: 1 }} textColor="#EF4444">
                  Revoke Access
                </Button>
              </View>
            </Card.Content>
          </Card>
        ))}

        <Button mode="contained" icon="plus" style={{ marginTop: 8 }}>
          Invite Caregiver
        </Button>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading family data...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.tabContainer}>
        <SegmentedButtons
          value={selectedTab}
          onValueChange={(value) => setSelectedTab(value as 'family' | 'dependents' | 'caregivers')}
          buttons={[
            { value: 'family', label: 'Family' },
            { value: 'dependents', label: 'Dependents' },
            { value: 'caregivers', label: 'Caregivers' },
          ]}
        />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {selectedTab === 'family' && renderFamilyTab()}
          {selectedTab === 'dependents' && renderDependentsTab()}
          {selectedTab === 'caregivers' && renderCaregiversTab()}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingTop: 8,
  },
  memberCard: {
    marginBottom: 16,
  },
  memberHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  memberActions: {
    flexDirection: 'row',
    gap: 12,
  },
  dependentCard: {
    marginBottom: 16,
  },
  dependentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  dependentActions: {
    flexDirection: 'row',
    gap: 12,
  },
  caregiverCard: {
    marginBottom: 16,
  },
  caregiverHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  permissionsSection: {
    marginBottom: 12,
  },
  permissionsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  permissionChip: {
    marginRight: 0,
    marginBottom: 0,
  },
  caregiverActions: {
    flexDirection: 'row',
    gap: 12,
  },
  emptyCard: {
    marginTop: 24,
  },
});
