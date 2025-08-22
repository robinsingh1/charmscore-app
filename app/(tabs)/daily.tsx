import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sun, Star, TrendingUp } from 'lucide-react-native';

export default function DailyScreen() {
  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#0f0f23', '#1a1a2e']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Sun size={32} color="#6366f1" />
          <Text style={styles.title}>Daily Insights</Text>
          <Text style={styles.subtitle}>Your cosmic guidance for today</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.horoscopeCard}>
          <View style={styles.cardHeader}>
            <Star size={24} color="#f59e0b" />
            <Text style={styles.cardTitle}>Today's Horoscope</Text>
          </View>
          <Text style={styles.horoscopeText}>
            The stars align for meaningful connections today. Your natural charm is heightened, 
            making this an ideal time for deep conversations and genuine connections.
          </Text>
        </View>

        <View style={styles.promptCard}>
          <View style={styles.cardHeader}>
            <TrendingUp size={24} color="#6366f1" />
            <Text style={styles.cardTitle}>Conversation Starter</Text>
          </View>
          <Text style={styles.promptText}>
            "What's something you've learned recently that completely changed your perspective?"
          </Text>
          <Text style={styles.promptNote}>
            Perfect for sparking meaningful dialogue and showing genuine interest.
          </Text>
        </View>

        <View style={styles.challengeCard}>
          <Text style={styles.challengeTitle}>Daily Rizz Challenge</Text>
          <Text style={styles.challengeDescription}>
            Send a message that includes a genuine compliment about something specific you noticed.
          </Text>
          <View style={styles.xpBadge}>
            <Text style={styles.xpText}>+50 XP</Text>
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
  content: {
    padding: 20,
  },
  horoscopeCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  promptCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  challengeCard: {
    backgroundColor: '#6366f1',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 8,
  },
  horoscopeText: {
    fontSize: 16,
    color: '#e2e8f0',
    lineHeight: 24,
  },
  promptText: {
    fontSize: 16,
    color: '#ffffff',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  promptNote: {
    fontSize: 14,
    color: '#94a3b8',
  },
  challengeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  challengeDescription: {
    fontSize: 16,
    color: '#e2e8f0',
    marginBottom: 12,
  },
  xpBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  xpText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});