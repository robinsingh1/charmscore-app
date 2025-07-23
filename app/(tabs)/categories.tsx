import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Smile, Zap, Star } from 'lucide-react-native';
import { useFavorites } from '@/hooks/useFavorites';
import { getLinesByCategory, categories } from '@/data/pickupLines';
import PickupLineCard from '@/components/PickupLineCard';

const categoryIcons = {
  smooth: Zap,
  funny: Smile,
  cheesy: Heart,
  classic: Star,
};

const categoryColors = {
  smooth: ['#667eea', '#764ba2'],
  funny: ['#ffecd2', '#fcb69f'],
  cheesy: ['#ff9a9e', '#fecfef'],
  classic: ['#a8edea', '#fed6e3'],
};

export default function CategoriesScreen() {
  const [selectedCategory, setSelectedCategory] = useState('smooth');
  const { favorites, toggleFavorite } = useFavorites();
  
  const lines = getLinesByCategory(selectedCategory);

  const renderCategoryButton = (category: string) => {
    const IconComponent = categoryIcons[category as keyof typeof categoryIcons];
    const isSelected = selectedCategory === category;
    
    return (
      <TouchableOpacity
        key={category}
        onPress={() => setSelectedCategory(category)}
        style={[
          styles.categoryButton,
          isSelected && styles.categoryButtonSelected,
        ]}
      >
        <LinearGradient
          colors={isSelected ? ['#e91e63', '#f06292'] : ['transparent', 'transparent']}
          style={styles.categoryButtonGradient}
        >
          <IconComponent
            size={20}
            color={isSelected ? '#fff' : '#666'}
          />
          <Text
            style={[
              styles.categoryButtonText,
              isSelected && styles.categoryButtonTextSelected,
            ]}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  const renderPickupLine = ({ item }: { item: any }) => (
    <PickupLineCard
      line={item}
      isFavorite={favorites.includes(item.id)}
      onToggleFavorite={() => toggleFavorite(item.id)}
      style={styles.lineCard}
    />
  );

  return (
    <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Categories</Text>
        <Text style={styles.headerSubtitle}>Choose your style</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map(renderCategoryButton)}
      </ScrollView>

      <View style={styles.linesContainer}>
        <Text style={styles.categoryTitle}>
          {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Lines
        </Text>
        
        <FlatList
          data={lines}
          renderItem={renderPickupLine}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.linesList}
        />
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
  categoriesContainer: {
    maxHeight: 60,
    marginBottom: 20,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryButton: {
    borderRadius: 25,
    overflow: 'hidden',
  },
  categoryButtonSelected: {
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  categoryButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  categoryButtonTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  linesContainer: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  linesList: {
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
});