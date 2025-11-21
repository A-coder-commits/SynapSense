import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useVibration } from '../context/VibrationContext';
import { Ionicons } from '@expo/vector-icons';

export default function NotificationsScreen({ navigation }) {
  const { theme } = useTheme();
  const { detections } = useVibration();

  const getStatusColor = (type) => {
    switch (type) {
      case 'familiar': return theme.success;
      case 'animal': return theme.warning;
      case 'intruder': return theme.danger;
      default: return theme.primary;
    }
  };

  const getStatusIcon = (type) => {
    switch (type) {
      case 'familiar': return 'checkmark-circle';
      case 'animal': return 'paw';
      case 'intruder': return 'warning';
      default: return 'person';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Notifications</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        {/* Detection List */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Recent Detections
        </Text>
        
        {detections.map((detection) => (
          <View 
            key={detection.id} 
            style={[styles.detectionCard, { backgroundColor: theme.card }]}
          >
            <View style={styles.detectionHeader}>
              <View style={styles.statusBadge}>
                <View style={[
                  styles.badge, 
                  { backgroundColor: getStatusColor(detection.type) }
                ]}>
                  <Ionicons 
                    name={getStatusIcon(detection.type)} 
                    size={16} 
                    color="#fff" 
                  />
                </View>
                <Text style={[styles.detectionType, { color: theme.text }]}>
                  {detection.label}
                </Text>
              </View>
              <Text style={[styles.timestamp, { color: theme.textSecondary }]}>
                {new Date(detection.timestamp).toLocaleTimeString()}
              </Text>
            </View>
            <Text style={[styles.amplitude, { color: theme.textSecondary }]}>
              Amplitude: {detection.amplitude.toFixed(2)}
            </Text>
            <Text style={[styles.confidence, { color: theme.textSecondary }]}>
              Confidence: {(detection.confidence * 100).toFixed(0)}%
            </Text>
          </View>
        ))}

        {detections.length === 0 && (
          <View style={[styles.emptyState, { backgroundColor: theme.card }]}>
            <Ionicons name="notifications-off" size={48} color={theme.textSecondary} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No detections yet
            </Text>
            <Text style={[styles.emptySubtext, { color: theme.textSecondary }]}>
              Use the Live Vibrations screen to detect vibrations
            </Text>
          </View>
        )}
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  detectionCard: {
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  detectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  detectionType: {
    fontSize: 16,
    fontWeight: '600',
  },
  timestamp: {
    fontSize: 12,
  },
  amplitude: {
    fontSize: 14,
    marginBottom: 4,
  },
  confidence: {
    fontSize: 12,
    opacity: 0.8,
  },
  emptyState: {
    padding: 40,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 16,
    marginTop: 10,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    marginTop: 5,
    textAlign: 'center',
  },
});