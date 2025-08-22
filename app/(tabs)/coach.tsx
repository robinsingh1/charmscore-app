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
import { Zap, Settings, Copy, Mic, Send } from 'lucide-react-native';

export default function CoachScreen() {
  const [selectedTone, setSelectedTone] = useState('flirty');
  const [situation, setSituation] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  const tones = [
    { id: 'flirty', label: 'Flirty', color: '#e91e63' },
    { id: 'playful', label: 'Playful', color: '#f59e0b' },
    { id: 'sincere', label: 'Sincere', color: '#6366f1' },
    { id: 'confident', label: 'Confident', color: '#8b5cf6' },
    { id: 'witty', label: 'Witty', color: '#10b981' },
  ];

  const mockSuggestions = [
    {
      text: "I couldn't help but notice your smile from across the room. Mind if I join you?",
      reason: "Genuine compliment that acknowledges attraction while being respectful"
    },
    {
      text: "You seem like someone who has interesting stories. Care to share one over coffee?",
      reason: "Shows interest in personality over just appearance"
    },
    {
      text: "I'm not usually this forward, but I'd regret not saying hi to you.",
      reason: "Honest and vulnerable approach that shows authentic interest"
    }
  ];

  const generateSuggestions = () => {
    setSuggestions(mockSuggestions);
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#0f0f23', '#1a1a2e']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Zap size={32} color="#6366f1" />
          <Text style={styles.title}>AI Rizz Coach</Text>
          <Text style={styles.subtitle}>Get personalized conversation starters</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.toneSection}>
          <Text style={styles.sectionTitle}>Choose Your Tone</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.toneScroll}>
            {tones.map((tone) => (
              <TouchableOpacity
                key={tone.id}
                style={[
                  styles.toneButton,
                  { backgroundColor: selectedTone === tone.id ? tone.color : '#1a1a2e' }
                ]}
                onPress={() => setSelectedTone(tone.id)}
              >
                <Text style={[
                  styles.toneText,
                  { color: selectedTone === tone.id ? '#ffffff' : '#94a3b8' }
                ]}>
                  {tone.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.situationSection}>
          <Text style={styles.sectionTitle}>Describe the Situation</Text>
          <TextInput
            style={styles.textInput}
            placeholder="e.g., approaching someone at a coffee shop..."
            placeholderTextColor="#64748b"
            value={situation}
            onChangeText={setSituation}
            multiline
          />
        </View>

        <TouchableOpacity style={styles.generateButton} onPress={generateSuggestions}>
          <Zap size={20} color="#ffffff" />
          <Text style={styles.generateButtonText}>Generate Suggestions</Text>
        </TouchableOpacity>

        {suggestions.length > 0 && (
          <View style={styles.suggestionsSection}>
            <Text style={styles.sectionTitle}>AI Suggestions</Text>
            {suggestions.map((suggestion, index) => (
              <View key={index} style={styles.suggestionCard}>
                <Text style={styles.suggestionText}>{suggestion.text}</Text>
                <Text style={styles.suggestionReason}>💡 {suggestion.reason}</Text>
                <View style={styles.suggestionActions}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Copy size={16} color="#6366f1" />
                    <Text style={styles.actionText}>Copy</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Send size={16} color="#6366f1" />
                    <Text style={styles.actionText}>Send</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={styles.liveCoachSection}>
          <Text style={styles.sectionTitle}>Live Coach</Text>
          <TouchableOpacity style={styles.liveCoachButton}>
            <Mic size={24} color="#6366f1" />
            <Text style={styles.liveCoachText}>Start Voice Coaching</Text>
            <Text style={styles.liveCoachSubtext}>Real-time conversation help</Text>
          </TouchableOpacity>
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
    marginBottom: 12,
  },
  toneSection: {
    marginBottom: 24,
  },
  toneScroll: {
    flexDirection: 'row',
  },
  toneButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  toneText: {
    fontSize: 14,
    fontWeight: '600',
  },
  situationSection: {
    marginBottom: 24,
  },
  textInput: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    color: '#ffffff',
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  generateButton: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  generateButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  suggestionsSection: {
    marginBottom: 24,
  },
  suggestionCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  suggestionText: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 24,
    marginBottom: 8,
  },
  suggestionReason: {
    fontSize: 14,
    color: '#94a3b8',
    fontStyle: 'italic',
    marginBottom: 12,
  },
  suggestionActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  actionText: {
    color: '#6366f1',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  liveCoachSection: {
    marginBottom: 24,
  },
  liveCoachButton: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#6366f1',
    borderStyle: 'dashed',
  },
  liveCoachText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6366f1',
    marginTop: 8,
  },
  liveCoachSubtext: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 4,
  },
});