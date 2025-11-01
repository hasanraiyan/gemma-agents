import React from 'react';
import { View, TextInput, StyleSheet, useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme/theme';

const SearchBar = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';
  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <View style={styles.searchIcon}>
        <MaterialIcons name="search" size={24} color={theme === 'dark' ? COLORS.textMutedDark : COLORS.textMutedLight} />
      </View>
      <TextInput
        style={styles.input}
        placeholder="Search for dinner, movies, adventures..."
        placeholderTextColor={theme === 'dark' ? COLORS.textMutedDark : COLORS.textMutedLight}
      />
    </View>
  );
};

const getStyles = (theme) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme === 'dark' ? COLORS.surfaceDark : COLORS.surfaceLight,
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 12,
    height: 56,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  searchIcon: {
    paddingLeft: 16,
  },
  input: {
    flex: 1,
    paddingLeft: 8,
    fontSize: 16,
    color: theme === 'dark' ? COLORS.textDark : COLORS.textLight,
  },
});

export default SearchBar;
