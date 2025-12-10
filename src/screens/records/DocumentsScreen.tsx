import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, List, Chip, Searchbar, SegmentedButtons, FAB } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { RecordsStackScreenProps } from '../../navigation/types';

interface Document {
  id: string;
  title: string;
  category: 'lab' | 'imaging' | 'visit' | 'immunization' | 'other';
  date: string;
  provider: string;
  fileType: string;
  fileSize: string;
}

export default function DocumentsScreen({ navigation }: RecordsStackScreenProps<'Documents'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [filteredDocuments, setFilteredDocuments] = useState<Document[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    if (auth.user) {
      fetchDocuments();
    }
  }, [auth.user]);

  useEffect(() => {
    filterDocuments();
  }, [searchQuery, filterCategory, documents]);

  const fetchDocuments = async () => {
    try {
      setLoading(true);

      // Mock data
      const mockDocuments: Document[] = [
        {
          id: '1',
          title: 'Complete Blood Count (CBC)',
          category: 'lab',
          date: '2024-11-15',
          provider: 'Quest Diagnostics',
          fileType: 'PDF',
          fileSize: '245 KB',
        },
        {
          id: '2',
          title: 'Chest X-Ray',
          category: 'imaging',
          date: '2024-10-20',
          provider: 'Radiology Associates',
          fileType: 'PDF',
          fileSize: '1.2 MB',
        },
        {
          id: '3',
          title: 'Annual Physical Visit Summary',
          category: 'visit',
          date: '2024-09-12',
          provider: 'Dr. Sarah Johnson',
          fileType: 'PDF',
          fileSize: '180 KB',
        },
        {
          id: '4',
          title: 'COVID-19 Vaccination Record',
          category: 'immunization',
          date: '2024-03-15',
          provider: 'CVS Pharmacy',
          fileType: 'PDF',
          fileSize: '95 KB',
        },
        {
          id: '5',
          title: 'Lipid Panel Results',
          category: 'lab',
          date: '2024-08-05',
          provider: 'LabCorp',
          fileType: 'PDF',
          fileSize: '156 KB',
        },
      ];

      setDocuments(mockDocuments);
      setFilteredDocuments(mockDocuments);
    } catch (error) {
      console.error('Error fetching documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterDocuments = () => {
    let filtered = documents;

    if (filterCategory !== 'all') {
      filtered = filtered.filter((doc) => doc.category === filterCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (doc) =>
          doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.provider.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredDocuments(filtered);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'lab':
        return theme.colors.primary;
      case 'imaging':
        return '#8B5CF6';
      case 'visit':
        return '#10B981';
      case 'immunization':
        return '#F59E0B';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'lab':
        return 'test-tube';
      case 'imaging':
        return 'file-image';
      case 'visit':
        return 'clipboard-text';
      case 'immunization':
        return 'needle';
      default:
        return 'file';
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'lab':
        return 'Lab Result';
      case 'imaging':
        return 'Imaging';
      case 'visit':
        return 'Visit Summary';
      case 'immunization':
        return 'Immunization';
      default:
        return 'Document';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const renderDocument = ({ item }: { item: Document }) => (
    <Card
      style={styles.documentCard}
      onPress={() => navigation.navigate('DocumentDetails', { documentId: item.id })}
    >
      <Card.Content>
        <View style={styles.documentHeader}>
          <View style={{ flex: 1 }}>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              {item.title}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
              {item.provider} • {formatDate(item.date)}
            </Text>
          </View>
          <Chip
            style={{ backgroundColor: `${getCategoryColor(item.category)}20` }}
            textStyle={{ color: getCategoryColor(item.category), fontSize: 10, fontWeight: '600' }}
            icon={getCategoryIcon(item.category)}
          >
            {getCategoryName(item.category).toUpperCase()}
          </Chip>
        </View>

        <View style={styles.documentFooter}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <List.Icon icon="file-pdf-box" color="#EF4444" style={{ margin: 0, marginRight: 4 }} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.fileType} • {item.fileSize}
            </Text>
          </View>
          <List.Icon icon="chevron-right" color={theme.colors.onSurfaceVariant} style={{ margin: 0 }} />
        </View>
      </Card.Content>
    </Card>
  );

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading documents...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search documents..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />

        <SegmentedButtons
          value={filterCategory}
          onValueChange={setFilterCategory}
          buttons={[
            { value: 'all', label: 'All' },
            { value: 'lab', label: 'Labs' },
            { value: 'imaging', label: 'Imaging' },
            { value: 'visit', label: 'Visits' },
          ]}
          style={styles.segmentedButtons}
        />
      </View>

      <FlatList
        data={filteredDocuments}
        renderItem={renderDocument}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="file-document" color={theme.colors.onSurfaceVariant} size={64} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 16 }}>
              No documents found
            </Text>
          </View>
        }
      />

      <FAB
        icon="upload"
        label="Upload"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => {}}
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
    marginBottom: 12,
  },
  segmentedButtons: {
    marginBottom: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 80,
  },
  documentCard: {
    marginBottom: 12,
  },
  documentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  documentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
