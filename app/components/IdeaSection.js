import React from 'react';
import { View, Text, FlatList, StyleSheet, useColorScheme } from 'react-native';
import IdeaCard from './IdeaCard';
import { COLORS } from '../../constants/theme/theme';

const IdeaSection = ({ title, data }) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';
  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        data={data}
        renderItem={({ item }) => <IdeaCard item={item} />}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const getStyles = (theme) => StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme === 'dark' ? COLORS.textDark : COLORS.textLight,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  listContent: {
    paddingLeft: 16,
  },
});

export default IdeaSection;
