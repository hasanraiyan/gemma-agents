import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme/theme';

const FilterChip = ({ label, icon, selected, onPress }) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';
  const styles = getStyles(theme, selected);

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      {icon && <MaterialIcons name={icon} size={18} style={styles.icon} />}
      <Text style={styles.label}>{label}</Text>
      {label === 'Price' && <MaterialIcons name="expand-more" size={18} style={styles.icon} />}
    </TouchableOpacity>
  );
};

const getStyles = (theme, selected) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: selected ? COLORS.primary : (theme === 'dark' ? COLORS.surfaceDark : COLORS.surfaceLight),
    borderRadius: 999,
    paddingHorizontal: 16,
    height: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    marginRight: 8,
  },
  label: {
    color: selected ? '#FFFFFF' : (theme === 'dark' ? COLORS.textDark : COLORS.textLight),
    fontSize: 14,
    fontWeight: '500',
  },
  icon: {
    color: selected ? '#FFFFFF' : (theme === 'dark' ? COLORS.textDark : COLORS.textLight),
    marginRight: 4,
  },
});

export default FilterChip;
