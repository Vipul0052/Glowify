import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const colorSchemes = {
  purple: {
    gradient: ['#f3e8ff', '#faf5ff'],
    border: '#e9d5ff',
    icon: '#a855f7',
    text: '#374151',
  },
  emerald: {
    gradient: ['#ecfdf5', '#f0fdf4'],
    border: '#a7f3d0',
    icon: '#059669',
    text: '#374151',
  },
  orange: {
    gradient: ['#fff7ed', '#fffbeb'],
    border: '#fed7aa',
    icon: '#ea580c',
    text: '#374151',
  },
};

export default function UploadSlot({ title, uploaded, onUpload, colorScheme }) {
  const colors = colorSchemes[colorScheme] || colorSchemes.purple;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onUpload}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={uploaded ? colors.gradient : ['#f9fafb', '#ffffff']}
        style={[
          styles.slot,
          {
            borderColor: uploaded ? colors.border : '#e5e7eb',
            borderWidth: uploaded ? 2 : 2,
            borderStyle: uploaded ? 'solid' : 'dashed',
          }
        ]}
      >
        <View style={[
          styles.iconContainer,
          {
            backgroundColor: uploaded ? 'rgba(255, 255, 255, 0.8)' : '#ffffff',
            borderColor: uploaded ? 'rgba(255, 255, 255, 0.3)' : '#f3f4f6',
          }
        ]}>
          <Ionicons
            name={uploaded ? 'checkmark' : 'camera'}
            size={28}
            color={uploaded ? '#059669' : '#9ca3af'}
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={[
            styles.title,
            { color: uploaded ? colors.text : '#6b7280' }
          ]}>
            {title}
          </Text>
          {uploaded && (
            <Text style={styles.uploadedText}>Uploaded ✓</Text>
          )}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    maxHeight: 140,
  },
  slot: {
    flex: 1,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  uploadedText: {
    fontSize: 14,
    color: '#059669',
    marginTop: 4,
  },
});