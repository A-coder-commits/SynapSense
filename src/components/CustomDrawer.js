import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function CustomDrawer(props) {
  const { theme } = useTheme();

  const menuItems = [
    { name: 'Dashboard', icon: 'home-outline', label: 'Dashboard' },
    { name: 'Live Vibrations', icon: 'pulse-outline', label: 'Live Vibrations' },
    { name: 'Notifications', icon: 'notifications-outline', label: 'Notifications' },
    { name: 'Settings', icon: 'settings-outline', label: 'Settings' },
  ];

  return (
    <DrawerContentScrollView 
      {...props}
      contentContainerStyle={{ flex: 1 }}
      style={{ backgroundColor: theme.background }}
    >
      <View style={styles.drawerContainer}>
        {/* User Profile Section */}
        <View style={[styles.userSection, { backgroundColor: theme.card }]}>
          <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
            <Ionicons name="person" size={30} color="#fff" />
          </View>
          <Text style={[styles.userName, { color: theme.text }]}>John Doe</Text>
          <Text style={[styles.userEmail, { color: theme.textSecondary }]}>
            john@example.com
          </Text>
        </View>

        {/* Drawer Items */}
        <View style={styles.drawerItems}>
          {menuItems.map((item, index) => {
            const isFocused = props.state.index === index;

            return (
              <TouchableOpacity
                key={item.name}
                style={[
                  styles.drawerItem,
                  isFocused && { backgroundColor: theme.primary + '20' }
                ]}
                onPress={() => props.navigation.navigate(item.name)}
              >
                <Ionicons
                  name={item.icon}
                  size={22}
                  color={isFocused ? theme.primary : theme.textSecondary}
                />
                <Text
                  style={[
                    styles.drawerLabel,
                    { 
                      color: isFocused ? theme.primary : theme.textSecondary 
                    }
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.version, { color: theme.textSecondary }]}>
            VibeGuard v1.0.0
          </Text>
        </View>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
  },
  userSection: {
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 14,
  },
  drawerItems: {
    flex: 1,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginHorizontal: 10,
    borderRadius: 10,
    marginBottom: 5,
  },
  drawerLabel: {
    fontSize: 16,
    marginLeft: 12,
    fontWeight: '500',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  version: {
    fontSize: 12,
  },
});