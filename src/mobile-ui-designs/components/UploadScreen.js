import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';

import UploadSlot from './UploadSlot';

export default function UploadScreen({ uploads, onUpload, onNext }) {
  const allUploaded = uploads.every(Boolean);

  const handleImagePicker = async (index) => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Permission needed',
          'Please grant camera roll permissions to upload photos.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onUpload(index);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const handleNext = () => {
    if (allUploaded) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onNext();
    }
  };

  return (
    <LinearGradient
      colors={['#f8f4ff', '#ffffff']}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Ionicons name="sparkles" size={32} color="#a855f7" />
            <Text style={styles.title}>Glowify</Text>
          </View>
          <Text style={styles.subtitle}>Upload 3 photos of your face to begin.</Text>
        </View>

        {/* Upload Slots */}
        <View style={styles.slotsContainer}>
          <UploadSlot
            title="Front"
            uploaded={uploads[0]}
            onUpload={() => handleImagePicker(0)}
            colorScheme="purple"
          />
          <UploadSlot
            title="Left"
            uploaded={uploads[1]}
            onUpload={() => handleImagePicker(1)}
            colorScheme="emerald"
          />
          <UploadSlot
            title="Right"
            uploaded={uploads[2]}
            onUpload={() => handleImagePicker(2)}
            colorScheme="orange"
          />
        </View>

        {/* Analyze Button */}
        <TouchableOpacity
          style={[
            styles.analyzeButton,
            allUploaded ? styles.analyzeButtonActive : styles.analyzeButtonDisabled
          ]}
          onPress={handleNext}
          disabled={!allUploaded}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={allUploaded ? ['#a855f7', '#ec4899'] : ['#e5e7eb', '#e5e7eb']}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons 
              name="sparkles" 
              size={20} 
              color={allUploaded ? '#ffffff' : '#9ca3af'} 
            />
            <Text style={[
              styles.buttonText,
              allUploaded ? styles.buttonTextActive : styles.buttonTextDisabled
            ]}>
              Analyze My Glow ✨
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 36,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 18,
    color: '#6b7280',
    textAlign: 'center',
  },
  slotsContainer: {
    flex: 1,
    gap: 24,
    marginBottom: 48,
  },
  analyzeButton: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  analyzeButtonActive: {
    transform: [{ scale: 1 }],
  },
  analyzeButtonDisabled: {
    opacity: 0.6,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  buttonTextActive: {
    color: '#ffffff',
  },
  buttonTextDisabled: {
    color: '#9ca3af',
  },
});