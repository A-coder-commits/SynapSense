import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useVibration } from '../context/VibrationContext';
import { Ionicons } from '@expo/vector-icons';
import StatCard from '../components/StatCard';
import StatusCard from '../components/StatusCard';
import BarChart from '../charts/BarChart';

export default function DashboardScreen({ navigation }) {
  const { theme } = useTheme();
  const { classification, stats } = useVibration();

  const getStatusColor = () => {
    switch (classification) {
      case 'Intruder!': return theme.danger;
      case 'Animal': return theme.warning;
      case 'Human': return theme.primary;
      case 'Familiar': return theme.success;
      default: return theme.textSecondary;
    }
  };

  const chartData = {
    labels: ['Human', 'Animal', 'Intruder', 'Familiar'],
    datasets: [{
      data: [stats.human, stats.animal, stats.intruder, stats.familiar]
    }]
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar backgroundColor={theme.background} barStyle={theme.isDark ? 'light-content' : 'dark-content'} />
      
     {/* Header */}
<View style={styles.header}>
  <TouchableOpacity onPress={() => navigation.openDrawer()}>
    <Ionicons name="menu" size={28} color={theme.text} />
  </TouchableOpacity>
  <Text style={[styles.headerTitle, { color: theme.text }]}>VibeGuard</Text>
  <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
    <Ionicons name="person-circle" size={28} color={theme.text} />
  </TouchableOpacity>
</View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={[styles.welcomeText, { color: theme.text }]}>
            Welcome User!
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Monitoring your property in real-time
          </Text>
        </View>

        {/* Status Card */}
        <StatusCard 
          status={classification}
          color={getStatusColor()}
          onCheck={() => navigation.navigate('Live Vibrations')}
        />

        {/* Stats Overview */}
        <View style={styles.statsSection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Detection Overview
          </Text>
          <View style={styles.statsGrid}>
            <StatCard
              title="Human"
              value={stats.human}
              color={theme.primary}
              icon="person"
            />
            <StatCard
              title="Animal"
              value={stats.animal}
              color={theme.warning}
              icon="paw"
            />
            <StatCard
              title="Intruder"
              value={stats.intruder}
              color={theme.danger}
              icon="warning"
            />
            <StatCard
              title="Familiar"
              value={stats.familiar}
              color={theme.success}
              icon="checkmark-circle"
            />
          </View>
        </View>

        {/* Bar Chart */}
        <View style={[styles.chartContainer, { backgroundColor: theme.card }]}>
          <Text style={[styles.chartTitle, { color: theme.text }]}>
            Recent Activity
          </Text>
          <BarChart data={chartData} theme={theme} />
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={[styles.bottomNav, { backgroundColor: theme.card }]}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Ionicons name="home" size={24} color={theme.primary} />
          <Text style={[styles.navText, { color: theme.primary }]}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Live Vibrations')}
        >
          <Ionicons name="stats-chart" size={24} color={theme.textSecondary} />
          <Text style={[styles.navText, { color: theme.textSecondary }]}>
            Graph
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Notifications')}
        >
          <Ionicons name="notifications" size={24} color={theme.textSecondary} />
          <Text style={[styles.navText, { color: theme.textSecondary }]}>
            Alerts
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  welcomeSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  chartContainer: {
    margin: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
});