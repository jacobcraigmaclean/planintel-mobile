import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  ActivityIndicator,
  Button,
  Searchbar,
  SegmentedButtons,
  FAB,
  Portal,
  Modal,
  List,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';
import * as DocumentPicker from 'expo-document-picker';

interface PolicyDocument {
  id: string;
  name: string;
  document_type: 'policy' | 'eob' | 'card' | 'other';
  coverage_type: 'medical' | 'dental' | 'vision';
  file_url: string;
  file_size: number;
  upload_date: string;
}

export default function PolicyLibraryScreen({
  navigation,
}: MainStackScreenProps<'PolicyLibrary'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [documents, setDocuments] = useState<PolicyDocument[]>([]);
  const [filteredDocuments, setFilteredDocuments] = useState<PolicyDocument[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState<'medical' | 'dental' | 'vision'>('medical');
  const [uploadModalVisible, setUploadModalVisible] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (auth.user) {
      fetchDocuments();
    }
  }, [auth.user, selectedTab]);

  useEffect(() => {
    filterDocuments();
  }, [searchQuery, documents]);

  const fetchDocuments = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      const { data, error } = await supabase
        .from('policy_documents')
        .select('*')
        .eq('user_id', auth.user.id)
        .eq('coverage_type', selectedTab)
        .order('upload_date', { ascending: false });

      if (error) throw error;

      setDocuments(data || []);
      setFilteredDocuments(data || []);
    } catch (error) {
      console.error('Error fetching documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterDocuments = () => {
    if (!searchQuery) {
      setFilteredDocuments(documents);
      return;
    }

    const filtered = documents.filter((doc) =>
      doc.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredDocuments(filtered);
  };

  const handleUploadDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        copyToCacheDirectory: true,
      });

      if (result.assets && result.assets[0]) {
        setUploadModalVisible(false);
        setUploading(true);

        // TODO: Upload file to storage and create database record
        await new Promise((resolve) => setTimeout(resolve, 2000));

        Alert.alert('Success', 'Document uploaded successfully');
        await fetchDocuments();
      }
    } catch (error) {
      console.error('Error uploading document:', error);
      Alert.alert('Error', 'Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  const getDocumentIcon = (docType: string) => {
    switch (docType) {
      case 'policy':
        return 'file-document';
      case 'eob':
        return 'file-chart';
      case 'card':
        return 'card-account-details';
      default:
        return 'file';
    }
  };

  const getDocumentTypeLabel = (docType: string) => {
    switch (docType) {
      case 'policy':
        return 'Policy Document';
      case 'eob':
        return 'Explanation of Benefits';
      case 'card':
        return 'Insurance Card';
      default:
        return 'Other Document';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const renderDocument = (doc: PolicyDocument) => (
    <Card key={doc.id} style={styles.documentCard}>
      <Card.Content>
        <View style={styles.documentHeader}>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <List.Icon icon={getDocumentIcon(doc.document_type)} color={theme.colors.primary} />
              <Text variant="titleMedium" style={{ fontWeight: '600', flex: 1 }}>
                {doc.name}
              </Text>
            </View>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4, marginLeft: 40 }}>
              {getDocumentTypeLabel(doc.document_type)} • {formatFileSize(doc.file_size)}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginLeft: 40 }}>
              Uploaded {new Date(doc.upload_date).toLocaleDateString()}
            </Text>
          </View>
        </View>

        <View style={styles.documentActions}>
          <Button mode="outlined" style={{ flex: 1 }} icon="eye">
            View
          </Button>
          <Button mode="outlined" style={{ flex: 1 }} icon="share">
            Share
          </Button>
          <Button mode="outlined" style={{ flex: 1 }} icon="delete">
            Delete
          </Button>
        </View>
      </Card.Content>
    </Card>
  );

  const renderUploadModal = () => (
    <Portal>
      <Modal
        visible={uploadModalVisible}
        onDismiss={() => setUploadModalVisible(false)}
        contentContainerStyle={[styles.modal, { backgroundColor: theme.colors.surface }]}
      >
        <Text variant="titleLarge" style={{ marginBottom: 16, fontWeight: '600' }}>
          Upload Document
        </Text>
        <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 24 }}>
          Upload insurance policy documents, EOBs, or insurance cards to your secure library.
        </Text>

        <Button
          mode="contained"
          icon="file-document"
          onPress={handleUploadDocument}
          style={styles.uploadButton}
        >
          Choose File
        </Button>

        <Button mode="text" onPress={() => setUploadModalVisible(false)} style={{ marginTop: 8 }}>
          Cancel
        </Button>
      </Modal>
    </Portal>
  );

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading policy library...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <SegmentedButtons
          value={selectedTab}
          onValueChange={(value) => setSelectedTab(value as 'medical' | 'dental' | 'vision')}
          buttons={[
            { value: 'medical', label: 'Medical' },
            { value: 'dental', label: 'Dental' },
            { value: 'vision', label: 'Vision' },
          ]}
        />

        <Searchbar
          placeholder="Search documents"
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {filteredDocuments.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Card.Content style={{ alignItems: 'center', paddingVertical: 32 }}>
                <List.Icon icon="folder-open" size={64} color={theme.colors.onSurfaceVariant} />
                <Text variant="titleMedium" style={{ marginTop: 16, marginBottom: 8 }}>
                  No Documents Found
                </Text>
                <Text
                  variant="bodyMedium"
                  style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 16 }}
                >
                  {searchQuery
                    ? 'No documents match your search'
                    : `Upload your ${selectedTab} insurance documents to get started`}
                </Text>
                {!searchQuery && (
                  <Button
                    mode="contained"
                    icon="upload"
                    onPress={() => setUploadModalVisible(true)}
                  >
                    Upload Document
                  </Button>
                )}
              </Card.Content>
            </Card>
          ) : (
            <View style={styles.documentsList}>
              <Text variant="titleMedium" style={{ marginBottom: 12, fontWeight: '600' }}>
                {filteredDocuments.length} {filteredDocuments.length === 1 ? 'Document' : 'Documents'}
              </Text>
              {filteredDocuments.map(renderDocument)}
            </View>
          )}
        </View>
      </ScrollView>

      <FAB
        icon="upload"
        label="Upload"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => setUploadModalVisible(true)}
        loading={uploading}
        disabled={uploading}
      />

      {renderUploadModal()}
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
    marginTop: 12,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 80,
  },
  documentsList: {
    gap: 12,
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
  documentActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  emptyCard: {
    marginTop: 24,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
  modal: {
    margin: 20,
    padding: 24,
    borderRadius: 12,
  },
  uploadButton: {
    marginBottom: 12,
  },
});
