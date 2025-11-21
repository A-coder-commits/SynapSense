import AsyncStorage from '@react-native-async-storage/async-storage';

class VibrationService {
  constructor() {
    this.simulationInterval = null;
    this.callbacks = [];
    this.simulationCount = 0;
  }

  startSimulation(callback) {
    this.callbacks.push(callback);
    
    if (this.simulationInterval) {
      return; // Already running
    }

    console.log('Starting vibration simulation...');
    
    this.simulationInterval = setInterval(() => {
      this.simulationCount++;
      
      // Create more realistic vibration patterns
      const baseAmplitude = Math.random() * 100;
      
      // Add occasional spikes for more interesting data
      let amplitude = baseAmplitude;
      let spike = baseAmplitude * 0.1;
      
      // Every 5-10 readings, create a significant event
      if (this.simulationCount % Math.floor(Math.random() * 5 + 5) === 0) {
        amplitude = Math.random() * 80 + 20; // 20-100 range for events
        spike = amplitude * (Math.random() * 0.5 + 0.5); // 50-100% spike
      }
      
      const frequency = 1 + Math.random() * 10;
      
      const data = {
        amplitude,
        frequency,
        spike,
        timestamp: Date.now()
      };

      // Call all registered callbacks
      this.callbacks.forEach(cb => {
        try {
          cb(data);
        } catch (error) {
          console.log('Error in vibration callback:', error);
        }
      });
    }, 1000); // Update every second for better visibility
  }

  stopSimulation() {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
      this.simulationCount = 0;
      console.log('Vibration simulation stopped');
    }
  }

  async getDetectionHistory() {
    try {
      const history = await AsyncStorage.getItem('vibeguard_detections');
      return history ? JSON.parse(history) : [];
    } catch (error) {
      console.log('Error getting detection history:', error);
      return [];
    }
  }

  async saveDetectionHistory(history) {
    try {
      await AsyncStorage.setItem('vibeguard_detections', JSON.stringify(history));
    } catch (error) {
      console.log('Error saving detection history:', error);
    }
  }

  async exportToCSV(detections) {
    const headers = 'Timestamp,Type,Label,Amplitude,Confidence\n';
    const csvData = detections.map(det => 
      `${det.timestamp},${det.type},${det.label},${det.amplitude.toFixed(2)},${det.confidence}`
    ).join('\n');
    
    return headers + csvData;
  }
}

export const vibrationService = new VibrationService();