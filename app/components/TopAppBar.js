import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme/theme';

const TopAppBar = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';
  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <MaterialIcons name="widgets" size={28} color={theme === 'dark' ? COLORS.textDark : COLORS.textLight} />
      </View>
      <Text style={styles.title}>Explore</Text>
      <View style={styles.iconContainer}>
        <TouchableOpacity>
          <MaterialIcons name="favorite-border" size={28} color={theme === 'dark' ? COLORS.textDark : COLORS.textLight} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const getStyles = (theme) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 8,
    backgroundColor: theme === 'dark' ? 'rgba(34, 16, 19, 0.8)' : 'rgba(248, 246, 246, 0.8)',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme === 'dark' ? COLORS.textDark : COLORS.textLight,
  },
  iconContainer: {
    width: 48,
    alignItems: 'center',
  }
});

export default TopAppBar;
