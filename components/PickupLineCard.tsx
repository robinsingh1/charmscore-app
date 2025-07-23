import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Heart, Copy } from 'lucide-react-native';
import * as Clipboard from 'expo-clipboard';

interface PickupLine {
  id: string;
  text: string;
  category: string;
}

interface PickupLineCardProps {
  line: PickupLine;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  style?: ViewStyle;
}

export default function PickupLineCard({
  line,
  isFavorite,
  onToggleFavorite,
  style,
}: PickupLineCardProps) {
  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(line.text);
    // In a real app, you might show a toast notification here
  };

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.lineText}>{line.text}</Text>
      <Text style={styles.category}>{line.category}</Text>
      
      <View style={styles.actions}>
        <TouchableOpacity
          onPress={copyToClipboard}
          style={styles.actionButton}
        >
          <Copy size={18} color="#666" />
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={onToggleFavorite}
          style={[
            styles.actionButton,
            {
              backgroundColor: isFavorite ? 'rgba(233, 30, 99, 0.1)' : '#f5f5f5',
            },
          ]}
        >
          <Heart
            size={18}
            color={isFavorite ? '#e91e63' : '#666'}
            fill={isFavorite ? '#e91e63' : 'transparent'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lineText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    marginBottom: 8,
  },
  category: {
    fontSize: 12,
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
});