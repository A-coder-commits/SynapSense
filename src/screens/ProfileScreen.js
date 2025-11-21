import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ navigation }) {
  const { theme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'John Doe',
    gender: 'Male',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    address: '123 Security Street, Safe City'
  });

  const handleSave = () => {
    if (!profile.name.trim() || !profile.email.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to original values if needed
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>My Profile</Text>
        <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
          <Ionicons 
            name={isEditing ? "close" : "create-outline"} 
            size={24} 
            color={theme.text} 
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Profile Header */}
        <View style={[styles.profileHeader, { backgroundColor: theme.card }]}>
          <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
            <Ionicons name="person" size={40} color="#fff" />
          </View>
          <Text style={[styles.profileName, { color: theme.text }]}>
            {profile.name}
          </Text>
          <Text style={[styles.profileRole, { color: theme.textSecondary }]}>
            VibeGuard User
          </Text>
        </View>

        {/* Profile Information */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Personal Information
          </Text>

          {/* Name */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Full Name *
            </Text>
            {isEditing ? (
              <TextInput
                style={[styles.input, { 
                  backgroundColor: theme.background, 
                  color: theme.text,
                  borderColor: theme.primary 
                }]}
                value={profile.name}
                onChangeText={(text) => setProfile(prev => ({ ...prev, name: text }))}
                placeholder="Enter your full name"
                placeholderTextColor={theme.textSecondary}
              />
            ) : (
              <Text style={[styles.value, { color: theme.text }]}>{profile.name}</Text>
            )}
          </View>

          {/* Gender */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Gender
            </Text>
            {isEditing ? (
              <View style={styles.genderContainer}>
                {['Male', 'Female', 'Other'].map((gender) => (
                  <TouchableOpacity
                    key={gender}
                    style={[
                      styles.genderOption,
                      { 
                        backgroundColor: profile.gender === gender ? theme.primary : theme.background,
                        borderColor: theme.textSecondary
                      }
                    ]}
                    onPress={() => setProfile(prev => ({ ...prev, gender }))}
                  >
                    <Text style={[
                      styles.genderText,
                      { color: profile.gender === gender ? '#fff' : theme.text }
                    ]}>
                      {gender}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <Text style={[styles.value, { color: theme.text }]}>{profile.gender}</Text>
            )}
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Email Address *
            </Text>
            {isEditing ? (
              <TextInput
                style={[styles.input, { 
                  backgroundColor: theme.background, 
                  color: theme.text,
                  borderColor: theme.primary 
                }]}
                value={profile.email}
                onChangeText={(text) => setProfile(prev => ({ ...prev, email: text }))}
                keyboardType="email-address"
                placeholder="Enter your email"
                placeholderTextColor={theme.textSecondary}
              />
            ) : (
              <Text style={[styles.value, { color: theme.text }]}>{profile.email}</Text>
            )}
          </View>

          {/* Phone */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Phone Number
            </Text>
            {isEditing ? (
              <TextInput
                style={[styles.input, { 
                  backgroundColor: theme.background, 
                  color: theme.text,
                  borderColor: theme.primary 
                }]}
                value={profile.phone}
                onChangeText={(text) => setProfile(prev => ({ ...prev, phone: text }))}
                keyboardType="phone-pad"
                placeholder="Enter your phone number"
                placeholderTextColor={theme.textSecondary}
              />
            ) : (
              <Text style={[styles.value, { color: theme.text }]}>{profile.phone}</Text>
            )}
          </View>

          {/* Address */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Address
            </Text>
            {isEditing ? (
              <TextInput
                style={[styles.input, { 
                  backgroundColor: theme.background, 
                  color: theme.text,
                  borderColor: theme.primary,
                  height: 80,
                  textAlignVertical: 'top'
                }]}
                value={profile.address}
                onChangeText={(text) => setProfile(prev => ({ ...prev, address: text }))}
                multiline
                numberOfLines={3}
                placeholder="Enter your address"
                placeholderTextColor={theme.textSecondary}
              />
            ) : (
              <Text style={[styles.value, { color: theme.text }]}>{profile.address}</Text>
            )}
          </View>

          {/* Save/Cancel Buttons */}
          {isEditing && (
            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={[styles.button, { backgroundColor: theme.danger }]}
                onPress={handleCancel}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.button, { backgroundColor: theme.success }]}
                onPress={handleSave}
              >
                <Text style={styles.buttonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Account Stats */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Account Statistics
          </Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Ionicons name="shield-checkmark" size={24} color={theme.primary} />
              <Text style={[styles.statNumber, { color: theme.text }]}>156</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                Total Detections
              </Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="warning" size={24} color={theme.warning} />
              <Text style={[styles.statNumber, { color: theme.text }]}>12</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                Intruder Alerts
              </Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="calendar" size={24} color={theme.accent} />
              <Text style={[styles.statNumber, { color: theme.text }]}>30</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                Days Active
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  profileHeader: {
    alignItems: 'center',
    padding: 30,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  profileRole: {
    fontSize: 16,
  },
  section: {
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
  },
  value: {
    fontSize: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#00000010',
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  genderOption: {
    flex: 0.3,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  genderText: {
    fontSize: 14,
    fontWeight: '500',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    flex: 0.48,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
});