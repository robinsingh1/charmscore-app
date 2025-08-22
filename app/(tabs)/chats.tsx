import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MessageCircle, Camera, Upload, AlertTriangle, TrendingUp } from 'lucide-react-native';

export default function ChatsScreen() {
  const [activeProjects, setActiveProjects] = useState([
    {
      id: 1,
      name: 'Sarah',
      avatar: '👩‍💼',
      lastMessage: 'Hey! How was your weekend?',
      vibeScore: 85,
      status: 'active',
      replyChance: 'High',
    },
    {
      id: 2,
      name: 'Alex',
      avatar: '🧑‍🎨',
      lastMessage: 'That sounds amazing!',
      vibeScore: 72,
      status: 'pending',
      replyChance: 'Medium',
    },
  ]);

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#0f0f23', '#1a1a2e']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <MessageCircle size={32} color="#6366f1" />
          <Text style={styles.title}>Chat Analyzer</Text>
          <Text style={styles.subtitle}>Get insights on your conversations</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.importSection}>
          <Text style={styles.sectionTitle}>Import Conversation</Text>
          
          <TouchableOpacity style={styles.importButton}>
            <Camera size={24} color="#6366f1" />
            <View style={styles.importButtonContent}>
              <Text style={styles.importButtonTitle}>Take Screenshot</Text>
              <Text style={styles.importButtonSubtitle}>Capture chat from any app</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.importButton}>
            <Upload size={24} color="#6366f1" />
            <View style={styles.importButtonContent}>
              <Text style={styles.importButtonTitle}>Upload Image</Text>
              <Text style={styles.importButtonSubtitle}>Select from photo library</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.projectsSection}>
          <Text style={styles.sectionTitle}>Active Chat Projects</Text>
          
          {activeProjects.map((project) => (
            <TouchableOpacity key={project.id} style={styles.projectCard}>
              <View style={styles.projectHeader}>
                <View style={styles.projectInfo}>
                  <Text style={styles.projectAvatar}>{project.avatar}</Text>
                  <View style={styles.projectDetails}>
                    <Text style={styles.projectName}>{project.name}</Text>
                    <Text style={styles.projectMessage}>{project.lastMessage}</Text>
                  </View>
                </View>
                <View style={styles.projectStats}>
                  <View style={styles.vibeScoreContainer}>
                    <Text style={styles.vibeScore}>{project.vibeScore}</Text>
                    <Text style={styles.vibeLabel}>Vibe</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.projectFooter}>
                <View style={styles.replyChance}>
                  <TrendingUp size={16} color="#10b981" />
                  <Text style={styles.replyChanceText}>{project.replyChance} reply chance</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: project.status === 'active' ? '#10b981' : '#f59e0b' }]}>
                  <Text style={styles.statusText}>{project.status}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.insightsSection}>
          <Text style={styles.sectionTitle}>Recent Insights</Text>
          
          <View style={styles.insightCard}>
            <View style={styles.insightHeader}>
              <AlertTriangle size={20} color="#f59e0b" />
              <Text style={styles.insightTitle}>Red Flag Detected</Text>
            </View>
            <Text style={styles.insightText}>
              Your conversation with Jordan shows signs of love bombing. Consider taking things slower.
            </Text>
            <TouchableOpacity style={styles.learnMoreButton}>
              <Text style={styles.learnMoreText}>Take Red Flag Quiz →</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.insightCard}>
            <View style={styles.insightHeader}>
              <TrendingUp size={20} color="#10b981" />
              <Text style={styles.insightTitle}>Great Momentum</Text>
            </View>
            <Text style={styles.insightText}>
              Your conversation style with Sarah is working well. She's responding positively to your humor.
            </Text>
          </View>
        </View>

        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Pro Tips</Text>
          <View style={styles.tipCard}>
            <Text style={styles.tipText}>
              💡 Messages sent between 7-9 PM have 40% higher response rates
            </Text>
          </View>
          <View style={styles.tipCard}>
            <Text style={styles.tipText}>
              🔥 Questions that show genuine interest get 3x more meaningful replies
            </Text>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 16,
  },
  importSection: {
    marginBottom: 32,
  },
  importButton: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  importButtonContent: {
    marginLeft: 16,
    flex: 1,
  },
  importButtonTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  importButtonSubtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 2,
  },
  projectsSection: {
    marginBottom: 32,
  },
  projectCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  projectInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  projectAvatar: {
    fontSize: 32,
    marginRight: 12,
  },
  projectDetails: {
    flex: 1,
  },
  projectName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  projectMessage: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 2,
  },
  projectStats: {
    alignItems: 'center',
  },
  vibeScoreContainer: {
    alignItems: 'center',
  },
  vibeScore: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  vibeLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  projectFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  replyChance: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  replyChanceText: {
    fontSize: 14,
    color: '#10b981',
    marginLeft: 4,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  insightsSection: {
    marginBottom: 32,
  },
  insightCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 8,
  },
  insightText: {
    fontSize: 14,
    color: '#e2e8f0',
    lineHeight: 20,
    marginBottom: 8,
  },
  learnMoreButton: {
    alignSelf: 'flex-start',
  },
  learnMoreText: {
    fontSize: 14,
    color: '#6366f1',
    fontWeight: '600',
  },
  tipsSection: {
    marginBottom: 32,
  },
  tipCard: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
  },
  tipText: {
    fontSize: 14,
    color: '#e2e8f0',
    lineHeight: 20,
  },
});