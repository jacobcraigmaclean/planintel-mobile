import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, TextInput, Button, Avatar } from 'react-native-paper';
import type { MainStackScreenProps } from '../navigation/types';

export default function EditProfileScreen({ navigation }: MainStackScreenProps<'EditProfile'>) {
  const theme = useTheme();

  const [firstName, setFirstName] = useState('John');
  const [lastName, setLastName] = useState('Doe');
  const [email, setEmail] = useState('john.doe@example.com');
  const [phone, setPhone] = useState('(555) 123-4567');
  const [dateOfBirth, setDateOfBirth] = useState('01/15/1985');
  const [address, setAddress] = useState('123 Main St');
  const [city, setCity] = useState('Los Angeles');
  const [state, setState] = useState('CA');
  const [zipCode, setZipCode] = useState('90001');

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Profile Photo */}
      <View style={styles.photoSection}>
        <Avatar.Icon size={100} icon="account" style={{ backgroundColor: theme.colors.primary }} />
        <Button mode="text" onPress={() => {}} style={{ marginTop: 8 }}>
          Change Photo
        </Button>
      </View>

      {/* Personal Information */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 16 }}>
            Personal Information
          </Text>

          <TextInput
            label="First Name"
            value={firstName}
            onChangeText={setFirstName}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Last Name"
            value={lastName}
            onChangeText={setLastName}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Date of Birth"
            value={dateOfBirth}
            onChangeText={setDateOfBirth}
            mode="outlined"
            placeholder="MM/DD/YYYY"
            style={styles.input}
          />
        </Card.Content>
      </Card>

      {/* Contact Information */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 16 }}>
            Contact Information
          </Text>

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            keyboardType="email-address"
            style={styles.input}
          />

          <TextInput
            label="Phone"
            value={phone}
            onChangeText={setPhone}
            mode="outlined"
            keyboardType="phone-pad"
            style={styles.input}
          />
        </Card.Content>
      </Card>

      {/* Address */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '600', marginBottom: 16 }}>
            Address
          </Text>

          <TextInput
            label="Street Address"
            value={address}
            onChangeText={setAddress}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="City"
            value={city}
            onChangeText={setCity}
            mode="outlined"
            style={styles.input}
          />

          <View style={styles.row}>
            <TextInput
              label="State"
              value={state}
              onChangeText={setState}
              mode="outlined"
              style={[styles.input, { flex: 1, marginRight: 8 }]}
            />

            <TextInput
              label="ZIP Code"
              value={zipCode}
              onChangeText={setZipCode}
              mode="outlined"
              keyboardType="number-pad"
              style={[styles.input, { flex: 1 }]}
            />
          </View>
        </Card.Content>
      </Card>

      {/* Save Button */}
      <Button
        mode="contained"
        onPress={() => navigation.goBack()}
        style={styles.saveButton}
        contentStyle={{ paddingVertical: 8 }}
      >
        Save Changes
      </Button>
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
  photoSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  card: {
    marginBottom: 16,
  },
  input: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
  },
  saveButton: {
    marginTop: 8,
  },
});
