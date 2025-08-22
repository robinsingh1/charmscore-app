import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Users, Trophy, Zap, Heart, Brain, Star } from 'lucide-react-native';

export default function QuizzesScreen() {
  const quizzes = [
    {
      id: 1,
      title: 'Flirtation Style',
      description: 'Discover your unique approach to romance',
      icon: Heart,
      color: '#e91e63',
      xp: 100,
      difficulty: 'Easy',
    },
    {
      id: 2,
      title: 'Love Language Radar',
      description: 'Identify how you express and receive love',
      icon: Star,
      color: '#f59e0b',
      xp: 150,
      difficulty: 'Medium',
    },
    {
      id: 3,
      title: 'Rizz Level Challenge',
      description: 'Test your conversation skills',
      icon: Zap,
      color: '#6366f1',
      xp: 200,
      difficulty: 'Hard',
    },
    {
      id: 4,
      title: 'First-Date Persona',
      description: 'Uncover your dating personality',
      icon: Users,
      color: '#8b5cf6',
      xp: 120,
      difficulty: 'Medium',
    },
    {
      id: 5,
      title: 'Red Flag Detector',
      description: 'Learn to spot warning signs',
      icon: Brain,
      color: '#ef4444',
      xp: 180,
      difficulty: 'Hard',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#0f0f23', '#1a1a2e']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Users size={32} color="#6366f1" />
          <Text style={styles.title}>Quizzes & Games</Text>
          <Text style={styles.subtitle}>Level up your dating game</Text>
        </View>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Trophy size={20} color="#f59e0b" />
            <Text style={styles.statLabel}>Rank</Text>
            <Text style={styles.statValue}>#127</Text>
          </View>
          <View style={styles.statItem}>
            <Zap size={20} color="#6366f1" />
            <Text style={styles.statLabel}>XP</Text>
            <Text style={styles.statValue}>2,450</Text>
          </View>
          <View style={styles.statItem}>
            <Star size={20} color="#e91e63" />
            <Text style={styles.statLabel}>Streak</Text>
            <Text style={styles.statValue}>7 days</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Available Quizzes</Text>
        
        {quizzes.map((quiz) => (
          <TouchableOpacity key={quiz.id} style={styles.quizCard}>
            <View style={styles.quizIconContainer}>
              <quiz.icon size={24} color={quiz.color} />
            </View>
            
            <View style={styles.quizContent}>
              <View style={styles.quizHeader}>
                <Text style={styles.quizTitle}>{quiz.title}</Text>
                <View style={[styles.difficultyBadge, { backgroundColor: quiz.color }]}>
                  <Text style={styles.difficultyText}>{quiz.difficulty}</Text>
                </View>
              </View>
              <Text style={styles.quizDescription}>{quiz.description}</Text>
              <View style={styles.quizFooter}>
                <Text style={styles.xpReward}>+{quiz.xp} XP</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
        
        <View style={styles.leaderboardCard}>
          <Text style={styles.leaderboardTitle}>Weekly Leaderboard</Text>
          <View style={styles.leaderboardItem}>
            <Text style={styles.leaderboardRank}>1.</Text>
            <Text style={styles.leaderboardName}>Sarah ✨</Text>
            <Text style={styles.leaderboardScore}>3,890 XP</Text>
          </View>
          <View style={styles.leaderboardItem}>
            <Text style={styles.leaderboardRank}>2.</Text>
            <Text style={styles.leaderboardName}>Alex 🔥</Text>
            <Text style={styles.leaderboardScore}>3,240 XP</Text>
          </View>
          <View style={styles.leaderboardItem}>
            <Text style={styles.leaderboardRank}>3.</Text>
            <Text style={styles.leaderboardName}>Jordan 💫</Text>
            <Text style={styles.leaderboardScore}>2,980 XP</Text>
          </View>
          <View style={[styles.leaderboardItem, styles.currentUser]}>
            <Text style={styles.leaderboardRank}>127.</Text>
            <Text style={styles.leaderboardName}>You 🌟</Text>
            <Text style={styles.leaderboardScore}>2,450 XP</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 2,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  quizCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  quizIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  quizContent: {
    flex: 1,
  },
  quizHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  quizTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#ffffff',
  },
  quizDescription: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 8,
  },
  quizFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  xpReward: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
  },
  leaderboardCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  leaderboardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  currentUser: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginTop: 8,
  },
  leaderboardRank: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
    width: 30,
  },
  leaderboardName: {
    fontSize: 14,
    color: '#ffffff',
    flex: 1,
  },
  leaderboardScore: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
  },
});