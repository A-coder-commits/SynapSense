import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useVibration } from '../context/VibrationContext';
import { Ionicons } from '@expo/vector-icons';
import LineChart from '../charts/LineChart';

export default function LiveVibrationsScreen({ navigation }) {
  const { theme } = useTheme();
  const { vibrationData, spikeData, isMonitoring, detectVibration } = useVibration();
  const [amplitudeInput, setAmplitudeInput] = useState('50');

  const rawSignalData = {
    labels: vibrationData.map((_, i) => i.toString()),
    datasets: [{
      data: vibrationData,
      color: () => theme.primary,
    }]
  };

  const spikeSignalData = {
    labels: spikeData.map((_, i) => i.toString()),
    datasets: [{
      data: spikeData,
      color: () => theme.accent,
    }]
  };

  const handleManualDetection = () => {
    const amplitude = parseFloat(amplitudeInput);
    if (isNaN(amplitude) || amplitude < 0 || amplitude > 100) {
      Alert.alert('Invalid Input', 'Please enter a valid amplitude between 0 and 100');
      return;
    }

    if (!isMonitoring) {
      Alert.alert('Monitoring Disabled', 'Please enable monitoring in Settings first');
      return;
    }

    detectVibration(amplitude);
    Alert.alert('Vibration Detected', `Amplitude: ${amplitude} - Processing...`);
  };

  const simulateRandomDetection = () => {
    if (!isMonitoring) {
      Alert.alert('Monitoring Disabled', 'Please enable monitoring in Settings first');
      return;
    }

    const randomAmplitude = Math.floor(Math.random() * 100);
    detectVibration(randomAmplitude);
    Alert.alert('Random Vibration', `Amplitude: ${randomAmplitude} - Processing...`);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Current Vibrations
        </Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Manual Input Section */}
        <View style={[styles.inputCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Manual Vibration Input
          </Text>
          
          <View style={styles.inputRow}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Amplitude (0-100):
            </Text>
            <TextInput
              style={[styles.input, { 
                backgroundColor: theme.background, 
                color: theme.text,
                borderColor: theme.textSecondary 
              }]}
              value={amplitudeInput}
              onChangeText={setAmplitudeInput}
              keyboardType="numeric"
              placeholder="Enter amplitude"
              placeholderTextColor={theme.textSecondary}
            />
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={[styles.button, { backgroundColor: theme.primary }]}
              onPress={handleManualDetection}
            >
              <Ionicons name="send" size={20} color="#fff" />
              <Text style={styles.buttonText}>Detect Vibration</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.button, { backgroundColor: theme.accent }]}
              onPress={simulateRandomDetection}
            >
              <Ionicons name="shuffle" size={20} color="#fff" />
              <Text style={styles.buttonText}>Random Test</Text>
            </TouchableOpacity>
          </View>

          <Text style={[styles.infoText, { color: theme.textSecondary }]}>
            {isMonitoring 
              ? 'Monitoring is ENABLED - Vibration detection active'
              : 'Monitoring is DISABLED - Enable in Settings'
            }
          </Text>
        </View>

        {/* Raw Signal Graph */}
        <View style={[styles.graphCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.graphTitle, { color: theme.text }]}>
            Incoming Raw Signal
          </Text>
          <LineChart 
            data={rawSignalData} 
            theme={theme}
            height={200}
          />
        </View>

        {/* Spike-Encoded Signal Graph */}
        <View style={[styles.graphCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.graphTitle, { color: theme.text }]}>
            Spike-Encoded Signal
          </Text>
          <LineChart 
            data={spikeSignalData} 
            theme={theme}
            height={200}
          />
        </View>

        {/* Info Section */}
        <View style={[styles.infoCard, { backgroundColor: theme.card }]}>
          <Ionicons name="information-circle" size={24} color={theme.primary} />
          <Text style={[styles.infoText, { color: theme.textSecondary }]}>
            Manual vibration detection mode. Enter amplitude values or use random test to simulate vibrations.
          </Text>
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
    justifyContent: 'center',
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
  inputCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    flex: 1,
    marginLeft: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 10,
    flex: 0.48,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  graphCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  graphTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },
  infoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    lineHeight: 20,
  },
});