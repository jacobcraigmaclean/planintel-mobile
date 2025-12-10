import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, List, Button } from 'react-native-paper';
import type { RecordsStackScreenProps } from '../../navigation/types';

export default function DocumentDetailsScreen({ navigation, route }: RecordsStackScreenProps<'DocumentDetails'>) {
  const { documentId } = route.params;
  const theme = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
            Complete Blood Count (CBC)
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
            Quest Diagnostics • November 15, 2024
          </Text>

          <View style={styles.documentPreview}>
            <List.Icon icon="file-pdf-box" color="#EF4444" size={64} />
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, marginTop: 16 }}>
              Document Preview
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
              PDF • 245 KB
            </Text>
          </View>

          <View style={styles.actions}>
            <Button mode="contained" icon="download" style={styles.actionButton}>
              Download
            </Button>
            <Button mode="outlined" icon="share-variant" style={styles.actionButton}>
              Share
            </Button>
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
  },
  card: {
    marginBottom: 16,
  },
  documentPreview: {
    alignItems: 'center',
    padding: 32,
    marginVertical: 24,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
});
