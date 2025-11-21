// src/context/ThemeContext.js
import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const lightTheme = {
    background: '#f8fafc',
    card: '#ffffff',
    text: '#1e293b',
    textSecondary: '#64748b',
    primary: '#0ea5e9',
    accent: '#06d6a0',
    danger: '#ef4444',
    warning: '#f59e0b',
    success: '#10b981',
    gradient: ['#0ea5e9', '#06d6a0'],
    shadow: '#00000020'
  };

  const darkTheme = {
    background: '#0a192f',
    card: '#1e293b',
    text: '#f1f5f9',
    textSecondary: '#94a3b8',
    primary: '#38bdf8',
    accent: '#34d399',
    danger: '#f87171',
    warning: '#fbbf24',
    success: '#34d399',
    gradient: ['#1e40af', '#06b6d4'],
    shadow: '#00000060'
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};