import React, { createContext, useState, useContext } from 'react';
import { vibrationService } from '../services/vibrationService';

const VibrationContext = createContext();

export const useVibration = () => useContext(VibrationContext);

export const VibrationProvider = ({ children }) => {
  const [vibrationData, setVibrationData] = useState([]);
  const [spikeData, setSpikeData] = useState([]);
  const [classification, setClassification] = useState('No Activity');
  const [detections, setDetections] = useState([]);
  const [stats, setStats] = useState({
    human: 0,
    animal: 0,
    intruder: 0,
    familiar: 0
  });
  const [isMonitoring, setIsMonitoring] = useState(false); // Start with monitoring OFF

  // Manual vibration detection function
  const detectVibration = async (amplitude, frequency = 1) => {
    if (!isMonitoring) return;

    const data = {
      amplitude,
      frequency,
      spike: amplitude * (Math.random() * 0.5 + 0.5),
      timestamp: Date.now()
    };

    processVibrationData(data);
  };

  const processVibrationData = async (data) => {
    // Update real-time data (keep last 100 points)
    setVibrationData(prev => {
      const newData = [...prev, data.amplitude];
      return newData.slice(-100);
    });
    
    setSpikeData(prev => {
      const newData = [...prev, data.spike];
      return newData.slice(-100);
    });

    // Classify and update
    const classifiedType = classifyVibration(data);
    setClassification(classifiedType.label);

    // Update stats
    setStats(prev => ({
      ...prev,
      [classifiedType.type]: prev[classifiedType.type] + 1
    }));

    // Save detection
    const detection = {
      id: Date.now().toString(),
      type: classifiedType.type,
      label: classifiedType.label,
      timestamp: new Date().toISOString(),
      amplitude: data.amplitude,
      confidence: classifiedType.confidence
    };

    setDetections(prev => [detection, ...prev.slice(0, 49)]);
    await saveDetection(detection);
  };

  const classifyVibration = (data) => {
    const { amplitude } = data;
    
    // Simple classification based on amplitude
    if (amplitude < 20) return { type: 'familiar', label: 'Familiar', confidence: 0.95 };
    if (amplitude >= 20 && amplitude < 50) return { type: 'animal', label: 'Animal', confidence: 0.85 };
    if (amplitude >= 50 && amplitude < 80) return { type: 'human', label: 'Human', confidence: 0.75 };
    return { type: 'intruder', label: 'Intruder!', confidence: 0.90 };
  };

  const saveDetection = async (detection) => {
    try {
      const history = await vibrationService.getDetectionHistory();
      const updatedHistory = [detection, ...history].slice(0, 100);
      await vibrationService.saveDetectionHistory(updatedHistory);
    } catch (error) {
      console.log('Error saving detection:', error);
    }
  };

  const loadDetectionHistory = async () => {
    try {
      const history = await vibrationService.getDetectionHistory();
      setDetections(history);
      
      // Initialize stats from history
      const initialStats = { human: 0, animal: 0, intruder: 0, familiar: 0 };
      history.forEach(detection => {
        if (initialStats.hasOwnProperty(detection.type)) {
          initialStats[detection.type]++;
        }
      });
      setStats(initialStats);
    } catch (error) {
      console.log('Error loading detection history:', error);
    }
  };

  const exportToCSV = async () => {
    return vibrationService.exportToCSV(detections);
  };

  const clearData = () => {
    setVibrationData([]);
    setSpikeData([]);
    setClassification('No Activity');
    setDetections([]);
    setStats({ human: 0, animal: 0, intruder: 0, familiar: 0 });
  };

  const value = {
    vibrationData,
    spikeData,
    classification,
    detections,
    stats,
    isMonitoring,
    setIsMonitoring,
    detectVibration, // Manual detection function
    exportToCSV,
    clearData,
    loadDetectionHistory
  };

  return (
    <VibrationContext.Provider value={value}>
      {children}
    </VibrationContext.Provider>
  );
};