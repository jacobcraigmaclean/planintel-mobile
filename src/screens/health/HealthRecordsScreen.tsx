import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import {
  Text,
  Card,
  Searchbar,
  Chip,
  useTheme,
  ActivityIndicator,
  List,
  IconButton,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface HealthRecord {
  id: string;
  file_name: string;
  category: string;
  provider_type: string;
  upload_date: string;
  file_type: string | null;
  file_size: number | null;
  notes: string | null;
  uploaded_by_provider_name: string | null;
}

export default function HealthRecordsScreen() {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [filteredRecords, setFilteredRecords] = useState<HealthRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    'Lab Results',
    'Visit Notes',
    'Imaging',
    'Prescription',
    'Vaccination',
    'Other',
  ];

  useEffect(() => {
    if (auth.user) {
      fetchHealthRecords();
    }
  }, [auth.user]);

  useEffect(() => {
    filterRecords();
  }, [searchQuery, selectedCategory, records]);

  const fetchHealthRecords = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('health_records')
        .select('*')
        .eq('patient_id', auth.user?.id)
        .eq('is_visible', true)
        .is('deleted_at', null)
        .order('upload_date', { ascending: false });

      if (error) throw error;

      setRecords(data || []);
      setFilteredRecords(data || []);
    } catch (error) {
      console.error('Error fetching health records:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterRecords = () => {
    let filtered = [...records];

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(record =>
        record.file_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.provider_type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(record =>
        record.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    setFilteredRecords(filtered);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return 'Unknown size';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getCategoryIcon = (category: string) => {
    const categoryLower = category.toLowerCase();
    if (categoryLower.includes('lab')) return 'flask';
    if (categoryLower.includes('visit') || categoryLower.includes('note')) return 'clipboard-text';
    if (categoryLower.includes('imaging') || categoryLower.includes('xray') || categoryLower.includes('mri')) return 'image-outline';
    if (categoryLower.includes('prescription')) return 'pill';
    if (categoryLower.includes('vaccination') || categoryLower.includes('immunization')) return 'needle';
    return 'file-document';
  };

  const getCategoryColor = (category: string) => {
    const categoryLower = category.toLowerCase();
    if (categoryLower.includes('lab')) return '#3B82F6';
    if (categoryLower.includes('visit') || categoryLower.includes('note')) return '#10B981';
    if (categoryLower.includes('imaging')) return '#8B5CF6';
    if (categoryLower.includes('prescription')) return '#F59E0B';
    if (categoryLower.includes('vaccination')) return '#EF4444';
    return theme.colors.primary;
  };

  const renderRecord = ({ item }: { item: HealthRecord }) => (
    <Card style={styles.recordCard}>
      <Card.Content>
        <View style={styles.recordHeader}>
          <View style={[styles.iconContainer, { backgroundColor: getCategoryColor(item.category) + '20' }]}>
            <List.Icon
              icon={getCategoryIcon(item.category)}
              color={getCategoryColor(item.category)}
            />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              {item.file_name}
            </Text>
            <View style={styles.metaRow}>
              <Text variant="bodySmall" style={{ color: theme.colors.primary }}>
                {item.category}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {' • '}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {formatDate(item.upload_date)}
              </Text>
            </View>
          </View>
          <IconButton
            icon="chevron-right"
            size={20}
            iconColor={theme.colors.onSurfaceVariant}
            onPress={() => {}}
          />
        </View>

        <View style={styles.detailsSection}>
          {item.provider_type && (
            <View style={styles.detailRow}>
              <List.Icon icon="hospital-building" color={theme.colors.onSurfaceVariant} />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
                {item.provider_type}
              </Text>
            </View>
          )}

          {item.uploaded_by_provider_name && (
            <View style={styles.detailRow}>
              <List.Icon icon="account" color={theme.colors.onSurfaceVariant} />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
                Uploaded by {item.uploaded_by_provider_name}
              </Text>
            </View>
          )}

          {item.file_size && (
            <View style={styles.detailRow}>
              <List.Icon icon="file" color={theme.colors.onSurfaceVariant} />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
                {item.file_type || 'Document'} • {formatFileSize(item.file_size)}
              </Text>
            </View>
          )}

          {item.notes && (
            <View style={styles.notesSection}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, fontStyle: 'italic' }}>
                {item.notes}
              </Text>
            </View>
          )}
        </View>
      </Card.Content>
    </Card>
  );

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading your health vault...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.searchSection}>
        <Searchbar
          placeholder="Search by name, category, or provider"
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipContainer}
          contentContainerStyle={styles.chipContent}
        >
          {categories.map((category) => (
            <Chip
              key={category}
              selected={selectedCategory === category}
              onPress={() => setSelectedCategory(
                selectedCategory === category ? null : category
              )}
              style={styles.chip}
              textStyle={{ fontSize: 12 }}
            >
              {category}
            </Chip>
          ))}
        </ScrollView>
      </View>

      <View style={styles.resultsHeader}>
        <Text variant="titleMedium" style={{ color: theme.colors.onBackground }}>
          {filteredRecords.length} {filteredRecords.length === 1 ? 'Record' : 'Records'}
        </Text>
      </View>

      <FlatList
        data={filteredRecords}
        renderItem={renderRecord}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="folder-open" color={theme.colors.onSurfaceVariant} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              No records found in your Health Vault.
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 4 }}>
              Your medical documents will appear here once uploaded.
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
  searchSection: {
    padding: 16,
    paddingBottom: 8,
  },
  searchbar: {
    marginBottom: 12,
  },
  chipContainer: {
    flexGrow: 0,
  },
  chipContent: {
    gap: 8,
  },
  chip: {
    marginRight: 0,
  },
  resultsHeader: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  recordCard: {
    marginBottom: 12,
  },
  recordHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    borderRadius: 8,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  detailsSection: {
    marginTop: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  notesSection: {
    marginTop: 8,
    padding: 8,
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 4,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
});
