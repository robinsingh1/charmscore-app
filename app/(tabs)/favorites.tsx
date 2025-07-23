import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart } from 'lucide-react-native';
import { useFavorites } from '@/hooks/useFavorites';
import { getLineById } from '@/data/pickupLines';
import PickupLineCard from '@/components/PickupLineCard';

export default function FavoritesScreen() {
  const { favorites, toggleFavorite } = useFavorites();

  const favoriteLines = favorites.map(getLineById).filter(Boolean);

  const renderPickupLine = ({ item }: { item: any }) => (
    <PickupLineCard
      line={item}
      isFavorite={true}
      onToggleFavorite={() => toggleFavorite(item.id)}
      style={styles.lineCard}
    />
  );

  const EmptyFavorites = () => (
    <View style={styles.emptyContainer}>
      <Heart size={64} color="rgba(255, 255, 255, 0.5)" />
      <Text style={styles.emptyTitle}>No favorites yet</Text>
      <Text style={styles.emptySubtitle}>
        Start adding pickup lines to your favorites by tapping the heart icon
      </Text>
    </View>
  );

  return (
    <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorites</Text>
        <Text style={styles.headerSubtitle}>
          Your saved pickup lines ({favoriteLines.length})
        </Text>
      </View>

      <View style={styles.favoritesContainer}>
        {favoriteLines.length === 0 ? (
          <EmptyFavorites />
        ) : (
          <FlatList
            data={favoriteLines}
            renderItem={renderPickupLine}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.favoritesList}
          />
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: 8,
  },
  favoritesContainer: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
  },
  favoritesList: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  lineCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 20,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
  },
});