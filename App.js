import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { ThemeProvider } from './src/context/ThemeContext';
import { VibrationProvider } from './src/context/VibrationContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <ThemeProvider>
      <VibrationProvider>
        <NavigationContainer>
          <StatusBar barStyle="light-content" backgroundColor="#0a192f" />
          <AppNavigator />
        </NavigationContainer>
      </VibrationProvider>
    </ThemeProvider>
  );
}