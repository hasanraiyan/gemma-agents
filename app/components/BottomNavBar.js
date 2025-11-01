import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme/theme';

const BottomNavBar = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';
  const styles = getStyles(theme);

  const navItems = [
    { icon: 'home', label: 'Home' },
    { icon: 'explore', label: 'Explore', active: true },
    { icon: 'add', label: 'Add', isCenter: true },
    { icon: 'chat-bubble-outline', label: 'Inbox' },
    { icon: 'person-outline', label: 'Profile' },
  ];

  return (
    <View style={styles.container}>
      {navItems.map((item, index) => (
        <TouchableOpacity key={index} style={styles.navItem}>
          {item.isCenter ? (
            <View style={styles.centerButton}>
              <MaterialIcons name={item.icon} size={36} color="#FFFFFF" />
            </View>
          ) : (
            <>
              <MaterialIcons name={item.icon} size={28} style={item.active ? styles.activeIcon : styles.icon} />
              <Text style={item.active ? styles.activeLabel : styles.label}>{item.label}</Text>
            </>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
};

const getStyles = (theme) => StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: theme === 'dark' ? 'rgba(34, 16, 19, 0.8)' : 'rgba(248, 246, 246, 0.8)',
    borderTopWidth: 1,
    borderTopColor: theme === 'dark' ? COLORS.surfaceDark : COLORS.surfaceLight,
  },
  navItem: {
    alignItems: 'center',
  },
  icon: {
    color: theme === 'dark' ? COLORS.textMutedDark : COLORS.textMutedLight,
  },
  activeIcon: {
    color: COLORS.primary,
  },
  label: {
    fontSize: 12,
    color: theme === 'dark' ? COLORS.textMutedDark : COLORS.textMutedLight,
  },
  activeLabel: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  centerButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -32,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
});

export default BottomNavBar;
