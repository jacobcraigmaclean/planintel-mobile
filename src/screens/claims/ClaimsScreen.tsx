import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, FlatList, Alert } from 'react-native';
import {
  Text,
  Card,
  Searchbar,
  Chip,
  useTheme,
  ActivityIndicator,
  List,
  ProgressBar,
  FAB,
  Portal,
  Modal,
  Button,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';

type ClaimStatus = 'pending' | 'approved' | 'denied' | 'processing';

interface Claim {
  id: string;
  claim_number: string;
  status: ClaimStatus;
  amount: number;
  service_date: string;
  submitted_date: string;
  description: string | null;
  provider_id: string | null;
}

export default function ClaimsScreen({ navigation }: MainStackScreenProps<'Claims'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [claims, setClaims] = useState<Claim[]>([]);
  const [filteredClaims, setFilteredClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState<ClaimStatus | null>(null);
  const [uploadModalVisible, setUploadModalVisible] = useState(false);
  const [uploadingReceipt, setUploadingReceipt] = useState(false);

  const statuses: ClaimStatus[] = ['pending', 'processing', 'approved', 'denied'];

  useEffect(() => {
    if (auth.user) {
      fetchClaims();
    }
  }, [auth.user]);

  useEffect(() => {
    filterClaims();
  }, [searchQuery, selectedStatus, claims]);

  const fetchClaims = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('claims')
        .select('*')
        .eq('user_id', auth.user.id)
        .order('submitted_date', { ascending: false });

      if (error) throw error;

      setClaims(data || []);
      setFilteredClaims(data || []);
    } catch (error) {
      console.error('Error fetching claims:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterClaims = () => {
    let filtered = [...claims];

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(claim =>
        claim.claim_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
        claim.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by status
    if (selectedStatus) {
      filtered = filtered.filter(claim => claim.status === selectedStatus);
    }

    setFilteredClaims(filtered);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getStatusColor = (status: ClaimStatus) => {
    switch (status) {
      case 'approved':
        return '#10B981';
      case 'denied':
        return '#EF4444';
      case 'processing':
        return '#F59E0B';
      case 'pending':
        return '#6B7280';
      default:
        return theme.colors.primary;
    }
  };

  const getStatusIcon = (status: ClaimStatus) => {
    switch (status) {
      case 'approved':
        return 'check-circle';
      case 'denied':
        return 'close-circle';
      case 'processing':
        return 'clock';
      case 'pending':
        return 'timer-sand';
      default:
        return 'help-circle';
    }
  };

  const getStatusLabel = (status: ClaimStatus) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const calculateSummary = () => {
    const total = filteredClaims.reduce((sum, claim) => sum + claim.amount, 0);
    const approved = filteredClaims.filter(c => c.status === 'approved').reduce((sum, c) => sum + c.amount, 0);
    const pending = filteredClaims.filter(c => c.status === 'pending' || c.status === 'processing').reduce((sum, c) => sum + c.amount, 0);
    const denied = filteredClaims.filter(c => c.status === 'denied').reduce((sum, c) => sum + c.amount, 0);

    return { total, approved, pending, denied };
  };

  const handleUploadFromCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Camera permission is required to take photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      await processReceiptImage(result.assets[0].uri);
    }
  };

  const handleUploadFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Photo library permission is required to select images.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      await processReceiptImage(result.assets[0].uri);
    }
  };

  const handleUploadDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
        copyToCacheDirectory: true,
      });

      if (result.assets && result.assets[0]) {
        await processReceiptImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking document:', error);
      Alert.alert('Error', 'Failed to select document');
    }
  };

  const processReceiptImage = async (imageUri: string) => {
    setUploadingReceipt(true);
    setUploadModalVisible(false);

    try {
      // TODO: Integrate with AI service to extract claim data from receipt
      // For now, we'll show a success message
      Alert.alert(
        'Receipt Uploaded',
        'Your receipt has been uploaded successfully. AI processing will extract claim details automatically.',
        [
          {
            text: 'OK',
            onPress: () => {
              // Refresh claims list
              fetchClaims();
            },
          },
        ]
      );
    } catch (error) {
      console.error('Error processing receipt:', error);
      Alert.alert('Error', 'Failed to process receipt. Please try again.');
    } finally {
      setUploadingReceipt(false);
    }
  };

  const summary = calculateSummary();

  const renderClaim = ({ item }: { item: Claim }) => (
    <Card
      style={styles.claimCard}
      onPress={() => navigation.navigate('ClaimDetails', { claimId: item.id })}
    >
      <Card.Content>
        <View style={styles.claimHeader}>
          <View style={{ flex: 1 }}>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
              Claim #{item.claim_number}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
              Service Date: {formatDate(item.service_date)}
            </Text>
          </View>
          <Chip
            icon={getStatusIcon(item.status)}
            style={{ backgroundColor: getStatusColor(item.status) + '20' }}
            textStyle={{ color: getStatusColor(item.status), fontWeight: '600' }}
          >
            {getStatusLabel(item.status)}
          </Chip>
        </View>

        {item.description && (
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, marginTop: 8 }}>
            {item.description}
          </Text>
        )}

        <View style={styles.claimDetails}>
          <View style={styles.amountSection}>
            <Text variant="headlineSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
              {formatCurrency(item.amount)}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Claim Amount
            </Text>
          </View>

          <View style={styles.dateSection}>
            <View style={styles.dateRow}>
              <List.Icon icon="calendar-clock" color={theme.colors.onSurfaceVariant} />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Submitted: {formatDate(item.submitted_date)}
              </Text>
            </View>
          </View>
        </View>

        {item.status === 'processing' && (
          <View style={styles.progressSection}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8 }}>
              Processing claim...
            </Text>
            <ProgressBar
              progress={0.6}
              color={getStatusColor('processing')}
              style={styles.progressBar}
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
          Loading claims...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Summary Cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.summaryContainer}
        contentContainerStyle={styles.summaryContent}
      >
        <Card style={[styles.summaryCard, { backgroundColor: theme.colors.primaryContainer }]}>
          <Card.Content>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Total Claims
            </Text>
            <Text variant="headlineSmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
              {formatCurrency(summary.total)}
            </Text>
          </Card.Content>
        </Card>

        <Card style={[styles.summaryCard, { backgroundColor: '#10B98120' }]}>
          <Card.Content>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Approved
            </Text>
            <Text variant="headlineSmall" style={{ color: '#10B981', fontWeight: 'bold' }}>
              {formatCurrency(summary.approved)}
            </Text>
          </Card.Content>
        </Card>

        <Card style={[styles.summaryCard, { backgroundColor: '#F59E0B20' }]}>
          <Card.Content>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Pending
            </Text>
            <Text variant="headlineSmall" style={{ color: '#F59E0B', fontWeight: 'bold' }}>
              {formatCurrency(summary.pending)}
            </Text>
          </Card.Content>
        </Card>

        <Card style={[styles.summaryCard, { backgroundColor: '#EF444420' }]}>
          <Card.Content>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Denied
            </Text>
            <Text variant="headlineSmall" style={{ color: '#EF4444', fontWeight: 'bold' }}>
              {formatCurrency(summary.denied)}
            </Text>
          </Card.Content>
        </Card>
      </ScrollView>

      <View style={styles.searchSection}>
        <Searchbar
          placeholder="Search by claim number or description"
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
          {statuses.map((status) => (
            <Chip
              key={status}
              selected={selectedStatus === status}
              onPress={() => setSelectedStatus(
                selectedStatus === status ? null : status
              )}
              style={styles.chip}
              textStyle={{ fontSize: 12 }}
            >
              {getStatusLabel(status)}
            </Chip>
          ))}
        </ScrollView>
      </View>

      <View style={styles.resultsHeader}>
        <Text variant="titleMedium" style={{ color: theme.colors.onBackground }}>
          {filteredClaims.length} {filteredClaims.length === 1 ? 'Claim' : 'Claims'}
        </Text>
      </View>

      <FlatList
        data={filteredClaims}
        renderItem={renderClaim}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <List.Icon icon="clipboard-list-outline" color={theme.colors.onSurfaceVariant} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
              No claims found.
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 4 }}>
              Your insurance claims will appear here once submitted.
            </Text>
          </View>
        }
      />

      <FAB
        icon="camera"
        label="Upload Receipt"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => setUploadModalVisible(true)}
        loading={uploadingReceipt}
        disabled={uploadingReceipt}
      />

      <Portal>
        <Modal
          visible={uploadModalVisible}
          onDismiss={() => setUploadModalVisible(false)}
          contentContainerStyle={[styles.modal, { backgroundColor: theme.colors.surface }]}
        >
          <Text variant="titleLarge" style={{ marginBottom: 16, fontWeight: '600' }}>
            Upload Receipt
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 24 }}>
            Choose how you'd like to upload your receipt. Our AI will automatically extract claim details.
          </Text>

          <Button
            mode="contained"
            icon="camera"
            onPress={handleUploadFromCamera}
            style={styles.uploadButton}
          >
            Take Photo
          </Button>

          <Button
            mode="outlined"
            icon="image"
            onPress={handleUploadFromGallery}
            style={styles.uploadButton}
          >
            Choose from Gallery
          </Button>

          <Button
            mode="outlined"
            icon="file-document"
            onPress={handleUploadDocument}
            style={styles.uploadButton}
          >
            Upload Document
          </Button>

          <Button
            mode="text"
            onPress={() => setUploadModalVisible(false)}
            style={{ marginTop: 8 }}
          >
            Cancel
          </Button>
        </Modal>
      </Portal>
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
  summaryContainer: {
    flexGrow: 0,
    paddingVertical: 16,
  },
  summaryContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  summaryCard: {
    width: 140,
    minHeight: 80,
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
  claimCard: {
    marginBottom: 12,
  },
  claimHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    margin: 0,
    marginRight: -4,
  },
  statusText: {
    fontWeight: '600',
  },
  claimDetails: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  amountSection: {
    marginBottom: 12,
  },
  dateSection: {
    gap: 4,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressSection: {
    marginTop: 12,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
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
