// src/components/StatusCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function StatusCard({ status, color, onCheck }) {
  const getGradientColors = (statusColor) => {
    switch (statusColor) {
      case '#ef4444': return ['#dc2626', '#ef4444']; // Red for intruder
      case '#f59e0b': return ['#d97706', '#f59e0b']; // Yellow for animal
      case '#0ea5e9': return ['#0284c7', '#0ea5e9']; // Blue for human
      case '#10b981': return ['#059669', '#10b981']; // Green for familiar
      default: return ['#64748b', '#94a3b8']; // Gray for no activity
    }
  };

  return (
    <LinearGradient
      colors={getGradientColors(color)}
      style={styles.card}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.statusLabel}>Current Status</Text>
        <Ionicons name="pulse" size={24} color="#fff" />
      </View>
      
      <Text style={styles.statusText}>{status}</Text>
      
      <TouchableOpacity style={styles.checkButton} onPress={onCheck}>
        <Text style={styles.checkButtonText}>
          {status === 'Intruder!' ? 'CHECK ALERT' : 'CHECK STATUS'}
        </Text>
        <Ionicons name="chevron-forward" size={20} color="#fff" />
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 20,
    padding: 25,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  statusLabel: {
    color: '#fff',
    fontSize: 16,
    opacity: 0.9,
    fontWeight: '500',
  },
  statusText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  checkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff20',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ffffff40',
  },
  checkButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 5,
  },
});