import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function Footer() {
  return (
    <LinearGradient
      colors={['rgba(248, 244, 255, 0.5)', 'rgba(254, 247, 247, 0.5)', 'rgba(240, 253, 250, 0.5)']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Ionicons name="warning" size={16} color="#f59e0b" />
        <Text style={styles.disclaimerText}>This is not medical advice.</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(168, 85, 247, 0.1)',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  disclaimerText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginLeft: 8,
  },
});