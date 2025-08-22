import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Star, Heart, Users, Plus, Download } from 'lucide-react-native';

export default function CompatibilityScreen() {
  const [yourSign, setYourSign] = useState('Scorpio');
  const [partnerSign, setPartnerSign] = useState('');

  const zodiacSigns = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];

  const compatibilityResults = {
    overall: 87,
    emotional: 92,
    intellectual: 78,
    physical: 85,
    summary: "Fire meets water in an intense, passionate connection. Your differences create magnetic attraction."
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#0f0f23', '#1a1a2e']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Star size={32} color="#6366f1" />
          <Text style={styles.title}>Compatibility</Text>
          <Text style={styles.subtitle}>Discover your cosmic connection</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>Enter Signs</Text>
          
          <View style={styles.signRow}>
            <View style={styles.signContainer}>
              <Text style={styles.signLabel}>Your Sign</Text>
              <TouchableOpacity style={styles.signButton}>
                <Text style={styles.signText}>♏ {yourSign}</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.plusIcon}>
              <Plus size={24} color="#6366f1" />
            </View>
            
            <View style={styles.signContainer}>
              <Text style={styles.signLabel}>Partner's Sign</Text>
              <TextInput
                style={styles.signInput}
                placeholder="Enter sign..."
                placeholderTextColor="#64748b"
                value={partnerSign}
                onChangeText={setPartnerSign}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.analyzeButton}>
            <Text style={styles.analyzeButtonText}>Analyze Compatibility</Text>
          </TouchableOpacity>
        </View>

        {partnerSign && (
          <View style={styles.resultsSection}>
            <View style={styles.overallScore}>
              <Text style={styles.overallScoreNumber}>{compatibilityResults.overall}%</Text>
              <Text style={styles.overallScoreLabel}>Overall Compatibility</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${compatibilityResults.overall}%` }]} />
              </View>
            </View>

            <View style={styles.detailedScores}>
              <View style={styles.scoreItem}>
                <Heart size={20} color="#e91e63" />
                <Text style={styles.scoreLabel}>Emotional</Text>
                <Text style={styles.scoreValue}>{compatibilityResults.emotional}%</Text>
              </View>
              <View style={styles.scoreItem}>
                <Users size={20} color="#6366f1" />
                <Text style={styles.scoreLabel}>Intellectual</Text>
                <Text style={styles.scoreValue}>{compatibilityResults.intellectual}%</Text>
              </View>
              <View style={styles.scoreItem}>
                <Star size={20} color="#f59e0b" />
                <Text style={styles.scoreLabel}>Physical</Text>
                <Text style={styles.scoreValue}>{compatibilityResults.physical}%</Text>
              </View>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Cosmic Insight</Text>
              <Text style={styles.summaryText}>{compatibilityResults.summary}</Text>
            </View>

            <View style={styles.adviceSection}>
              <Text style={styles.sectionTitle}>Relationship Advice</Text>
              
              <View style={styles.adviceCard}>
                <Text style={styles.adviceTitle}>💫 Strengths</Text>
                <Text style={styles.adviceText}>
                  Your emotional intensity and their adaptability create a dynamic that's both challenging and rewarding.
                </Text>
              </View>

              <View style={styles.adviceCard}>
                <Text style={styles.adviceTitle}>⚠️ Watch Out For</Text>
                <Text style={styles.adviceText}>
                  Communication styles may clash. Take time to understand each other's needs.
                </Text>
              </View>

              <View style={styles.adviceCard}>
                <Text style={styles.adviceTitle}>🔥 Date Ideas</Text>
                <Text style={styles.adviceText}>
                  Try escape rooms, cooking classes, or stargazing. Shared adventures strengthen your bond.
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.reportButton}>
              <Download size={20} color="#6366f1" />
              <Text style={styles.reportButtonText}>Download Full Report</Text>
              <Text style={styles.proLabel}>PRO</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.partnerTestSection}>
          <Text style={styles.sectionTitle}>Partner Compatibility Test</Text>
          <View style={styles.testCard}>
            <Text style={styles.testTitle}>Invite Your Partner</Text>
            <Text style={styles.testDescription}>
              Send a quick 5-question compatibility test to get deeper insights into your connection.
            </Text>
            <TouchableOpacity style={styles.inviteButton}>
              <Text style={styles.inviteButtonText}>Send Invite</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.popularSection}>
          <Text style={styles.sectionTitle}>Popular Matches</Text>
          <View style={styles.popularGrid}>
            <TouchableOpacity style={styles.popularCard}>
              <Text style={styles.popularSigns}>♏ + ♓</Text>
              <Text style={styles.popularScore}>94%</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.popularCard}>
              <Text style={styles.popularSigns}>♏ + ♋</Text>
              <Text style={styles.popularScore}>91%</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.popularCard}>
              <Text style={styles.popularSigns}>♏ + ♑</Text>
              <Text style={styles.popularScore}>88%</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.popularCard}>
              <Text style={styles.popularSigns}>♏ + ♍</Text>
              <Text style={styles.popularScore}>85%</Text>
            </TouchableOpacity>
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
  inputSection: {
    marginBottom: 32,
  },
  signRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  signContainer: {
    flex: 1,
  },
  signLabel: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 8,
  },
  signButton: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  signText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  signInput: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    color: '#ffffff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#2a2a3e',
    textAlign: 'center',
  },
  plusIcon: {
    marginHorizontal: 16,
    padding: 8,
  },
  analyzeButton: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  analyzeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultsSection: {
    marginBottom: 32,
  },
  overallScore: {
    alignItems: 'center',
    marginBottom: 24,
  },
  overallScoreNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  overallScoreLabel: {
    fontSize: 16,
    color: '#94a3b8',
    marginTop: 4,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#1a1a2e',
    borderRadius: 4,
    marginTop: 16,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 4,
  },
  detailedScores: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  scoreItem: {
    alignItems: 'center',
  },
  scoreLabel: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
  },
  scoreValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 2,
  },
  summaryCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 14,
    color: '#e2e8f0',
    lineHeight: 20,
  },
  adviceSection: {
    marginBottom: 24,
  },
  adviceCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  adviceTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  adviceText: {
    fontSize: 14,
    color: '#e2e8f0',
    lineHeight: 18,
  },
  reportButton: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    borderWidth: 2,
    borderColor: '#6366f1',
    borderStyle: 'dashed',
  },
  reportButtonText: {
    color: '#6366f1',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
    marginRight: 8,
  },
  proLabel: {
    backgroundColor: '#6366f1',
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  partnerTestSection: {
    marginBottom: 32,
  },
  testCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  testTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  testDescription: {
    fontSize: 14,
    color: '#e2e8f0',
    lineHeight: 20,
    marginBottom: 16,
  },
  inviteButton: {
    backgroundColor: '#6366f1',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  inviteButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  popularSection: {
    marginBottom: 32,
  },
  popularGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  popularCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '47%',
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  popularSigns: {
    fontSize: 18,
    color: '#ffffff',
    marginBottom: 4,
  },
  popularScore: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6366f1',
  },
});