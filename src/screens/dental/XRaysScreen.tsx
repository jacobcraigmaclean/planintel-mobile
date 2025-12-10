import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Image } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, Searchbar } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HealthStackScreenProps } from '../../navigation/types';

interface XRay {
  id: string;
  type: 'bitewing' | 'periapical' | 'panoramic' | 'cephalometric';
  date: string;
  dentist: string;
  facility: string;
  tooth_number?: string;
  findings: string;
  image_url?: string;
  notes?: string;
}

export default function XRaysScreen({ navigation }: HealthStackScreenProps<'XRays'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [xrays, setXRays] = useState<XRay[]>([]);
  const [filteredXRays, setFilteredXRays] = useState<XRay[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (auth.user) {
      fetchXRays();
    }
  }, [auth.user]);

  useEffect(() => {
    filterXRays();
  }, [searchQuery, xrays]);

  const fetchXRays = async () => {
    try {
      setLoading(true);

      // Mock data for now
      const mockXRays: XRay[] = [
        {
          id: '1',
          type: 'panoramic',
          date: '2024-12-01',
          dentist: 'Dr. Jennifer Martinez',
          facility: 'Bright Smile Dental',
          findings: 'All teeth present and accounted for. No obvious pathology detected.',
          notes: 'Routine panoramic x-ray for annual exam',
        },
        {
          id: '2',
          type: 'bitewing',
          date: '2024-09-15',
          dentist: 'Dr. Jennifer Martinez',
          facility: 'Bright Smile Dental',
          tooth_number: '#19',
          findings: 'Cavity detected in lower left molar',
          notes: 'Composite filling recommended',
        },
        {
          id: '3',
          type: 'periapical',
          date: '2024-06-10',
          dentist: 'Dr. Jennifer Martinez',
          facility: 'Bright Smile Dental',
          tooth_number: '#3',
          findings: 'Root canal appears intact. No signs of infection.',
        },
        {
          id: '4',
          type: 'bitewing',
          date: '2024-03-20',
          dentist: 'Dr. Robert Chen',
          facility: 'Dental Specialists Center',
          tooth_number: '#14',
          findings: 'Tooth structure compromised. Crown placement recommended.',
          notes: 'X-ray taken before crown procedure',
        },
        {
          id: '5',
          type: 'periapical',
          date: '2023-11-05',
          dentist: 'Dr. Sarah Thompson',
          facility: 'Emergency Dental Care',
          tooth_number: '#30',
          findings: 'Severe infection at root apex. Root canal required immediately.',
          notes: 'Emergency x-ray',
        },
        {
          id: '6',
          type: 'panoramic',
          date: '2023-06-01',
          dentist: 'Dr. Jennifer Martinez',
          facility: 'Bright Smile Dental',
          findings: 'Minor bone loss consistent with age. No immediate concerns.',
          notes: 'Annual panoramic x-ray',
        },
      ];

      setXRays(mockXRays);
      setFilteredXRays(mockXRays);
    } catch (error) {
      console.error('Error fetching x-rays:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterXRays = () => {
    if (!searchQuery) {
      setFilteredXRays(xrays);
      return;
    }

    const filtered = xrays.filter(
      (xray) =>
        xray.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        xray.findings.toLowerCase().includes(searchQuery.toLowerCase()) ||
        xray.dentist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        xray.tooth_number?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setFilteredXRays(filtered);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getXRayTypeColor = (type: string) => {
    switch (type) {
      case 'bitewing':
        return '#10B981';
      case 'periapical':
        return theme.colors.primary;
      case 'panoramic':
        return '#8B5CF6';
      case 'cephalometric':
        return '#F59E0B';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getXRayTypeIcon = (type: string) => {
    switch (type) {
      case 'bitewing':
        return 'tooth';
      case 'periapical':
        return 'tooth-outline';
      case 'panoramic':
        return 'panorama';
      case 'cephalometric':
        return 'head-outline';
      default:
        return 'image';
    }
  };

  const getXRayTypeName = (type: string) => {
    switch (type) {
      case 'bitewing':
        return 'Bitewing';
      case 'periapical':
        return 'Periapical';
      case 'panoramic':
        return 'Panoramic';
      case 'cephalometric':
        return 'Cephalometric';
      default:
        return type;
    }
  };

  const renderXRay = ({ item }: { item: XRay }) => (
    <Card style={styles.xrayCard}>
      <Card.Content>
        <View style={styles.xrayHeader}>
          <View style={{ flex: 1 }}>
            <View style={styles.titleRow}>
              <List.Icon icon={getXRayTypeIcon(item.type)} color={getXRayTypeColor(item.type)} style={styles.typeIcon} />
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', flex: 1 }}>
                {getXRayTypeName(item.type)} X-Ray
              </Text>
            </View>
            {item.tooth_number && (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4, marginLeft: 40 }}>
                Tooth: {item.tooth_number}
              </Text>
            )}
          </View>
          <Chip
            style={{ backgroundColor: `${getXRayTypeColor(item.type)}20` }}
            textStyle={{ color: getXRayTypeColor(item.type), fontSize: 11, fontWeight: '600' }}
          >
            {item.type.toUpperCase()}
          </Chip>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <List.Icon icon="calendar" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {formatDate(item.date)}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="doctor" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.dentist}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <List.Icon icon="hospital-building" color={theme.colors.onSurfaceVariant} style={styles.infoIcon} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.facility}
            </Text>
          </View>
        </View>

        <View style={styles.findingsSection}>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}>
            Findings
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>
            {item.findings}
          </Text>
        </View>

        {item.notes && (
          <View style={styles.notesSection}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, fontStyle: 'italic' }}>
              Note: {item.notes}
            </Text>
          </View>
        )}

        {item.image_url && (
          <View style={styles.imageSection}>
            <Image
              source={{ uri: item.image_url }}
              style={styles.xrayImage}
              resizeMode="contain"
            />
          </View>
        )}
      </Card.Content>
    </Card>
  );

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading x-rays...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search x-rays..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <FlatList
        data={filteredXRays}
        renderItem={renderXRay}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="image" color={theme.colors.onSurfaceVariant} size={64} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 16 }}>
              No x-rays found
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              Your dental x-ray history will appear here
            </Text>
          </View>
        }
      />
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
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  searchbar: {
    marginBottom: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  xrayCard: {
    marginBottom: 12,
  },
  xrayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeIcon: {
    margin: 0,
    marginRight: 8,
  },
  infoSection: {
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoIcon: {
    margin: 0,
    marginRight: 4,
  },
  findingsSection: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  notesSection: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  imageSection: {
    marginTop: 12,
    borderRadius: 8,
    overflow: 'hidden',
  },
  xrayImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#000',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
