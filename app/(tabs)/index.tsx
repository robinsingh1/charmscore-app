import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, RefreshCw, Sparkles } from 'lucide-react-native';
import { useFavorites } from '@/hooks/useFavorites';
import { getRandomLine } from '@/data/pickupLines';
import PickupLineCard from '@/components/PickupLineCard';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [dailyLine, setDailyLine] = useState(getRandomLine());
  const [featuredLines, setFeaturedLines] = useState([
    getRandomLine(),
    getRandomLine(),
    getRandomLine(),
  ]);
  const { favorites, toggleFavorite } = useFavorites();

  const refreshDailyLine = () => {
    setDailyLine(getRandomLine());
  };

  const refreshFeatured = () => {
    setFeaturedLines([getRandomLine(), getRandomLine(), getRandomLine()]);
  };

  return (
    <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>CharmScore</Text>
          <Text style={styles.headerSubtitle}>
            Level up your conversation game
          </Text>
        </View>

        <View style={styles.dailySection}>
          <View style={styles.dailySectionHeader}>
            <View style={styles.dailyTitleContainer}>
              <Sparkles size={20} color="#fff" />
              <Text style={styles.dailyTitle}>Line of the Day</Text>
            </View>
            <TouchableOpacity onPress={refreshDailyLine} style={styles.refreshButton}>
              <RefreshCw size={18} color="#fff" />
            </TouchableOpacity>
          </View>
          
          <PickupLineCard
            line={dailyLine}
            isFavorite={favorites.includes(dailyLine.id)}
            onToggleFavorite={() => toggleFavorite(dailyLine.id)}
            style={styles.dailyCard}
          />
        </View>

        <View style={styles.featuredSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Lines</Text>
            <TouchableOpacity onPress={refreshFeatured}>
              <Text style={styles.refreshText}>Refresh</Text>
            </TouchableOpacity>
          </View>
          
          {featuredLines.map((line, index) => (
            <PickupLineCard
              key={`${line.id}-${index}`}
              line={line}
              isFavorite={favorites.includes(line.id)}
              onToggleFavorite={() => toggleFavorite(line.id)}
              style={styles.featuredCard}
            />
          ))}
        </View>

        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>∞</Text>
            <Text style={styles.statLabel}>Possibilities</Text>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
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
  dailySection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  dailySectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  dailyTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dailyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  refreshButton: {
    padding: 8,
  },
  dailyCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  featuredSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  refreshText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textDecorationLine: 'underline',
  },
  featuredCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    width: (width - 60) / 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
});