import React from 'react';
import { View, Text, ImageBackground, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme/theme';

const IdeaCard = ({ item }) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';
  const styles = getStyles(theme);
  const [isFavorite, setIsFavorite] = React.useState(item.isFavorite);

  return (
    <View style={styles.container}>
      <ImageBackground source={{ uri: item.image }} style={styles.image} imageStyle={styles.imageStyle}>
        <TouchableOpacity onPress={() => setIsFavorite(!isFavorite)} style={styles.favoriteButton}>
          <MaterialIcons name={isFavorite ? "favorite" : "favorite-border"} size={24} color={isFavorite ? COLORS.primary : '#FFFFFF'} />
        </TouchableOpacity>
      </ImageBackground>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.tags.join(', ')}</Text>
      </View>
    </View>
  );
};

const getStyles = (theme) => StyleSheet.create({
  container: {
    width: 256,
    borderRadius: 12,
    backgroundColor: theme === 'dark' ? COLORS.surfaceDark : COLORS.backgroundLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
    marginRight: 16,
  },
  image: {
    width: '100%',
    aspectRatio: 4 / 3,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  imageStyle: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 999,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme === 'dark' ? COLORS.textDark : COLORS.textLight,
  },
  subtitle: {
    fontSize: 14,
    color: theme === 'dark' ? COLORS.textMutedDark : COLORS.textMutedLight,
  },
});

export default IdeaCard;
