import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function ResultsScreen({ onTryAgain }) {
  const handleTryAgain = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onTryAgain();
  };

  return (
    <LinearGradient
      colors={['#f8f4ff', '#ffffff']}
      style={styles.container}
    >
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Results Card */}
        <LinearGradient
          colors={['#f8f4ff', '#fef7f7', '#f0fdfa']}
          style={styles.resultCard}
        >
          {/* Main Assessment */}
          <View style={styles.assessmentContainer}>
            <Text style={styles.assessmentText}>
              Looks like you skipped sleep since 2015 😴
            </Text>
            <Text style={styles.assessmentSubtext}>
              But don't worry, we've got the perfect glow-up plan!
            </Text>
          </View>

          {/* Glow Tips Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Suggested Glow Tips</Text>
            
            <View style={styles.tipsContainer}>
              {/* Tip 1 */}
              <View style={styles.tipItem}>
                <LinearGradient
                  colors={['#f3e8ff', '#faf5ff']}
                  style={styles.tipIcon}
                >
                  <Ionicons name="moon" size={24} color="#a855f7" />
                </LinearGradient>
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>Beauty Sleep Reset</Text>
                  <Text style={styles.tipDescription}>8 hours of pure glow magic</Text>
                </View>
              </View>

              {/* Tip 2 */}
              <View style={styles.tipItem}>
                <LinearGradient
                  colors={['#ecfdf5', '#f0fdf4']}
                  style={styles.tipIcon}
                >
                  <Ionicons name="sparkles" size={24} color="#059669" />
                </LinearGradient>
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>Radiance Boost</Text>
                  <Text style={styles.tipDescription}>Illuminate your natural glow</Text>
                </View>
              </View>

              {/* Tip 3 */}
              <View style={styles.tipItem}>
                <LinearGradient
                  colors={['#fef2f2', '#fef7f7']}
                  style={styles.tipIcon}
                >
                  <Ionicons name="heart" size={24} color="#dc2626" />
                </LinearGradient>
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>Self-Love Package</Text>
                  <Text style={styles.tipDescription}>Because you're already gorgeous</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Cost Section */}
          <LinearGradient
            colors={['rgba(255, 255, 255, 0.6)', 'rgba(255, 255, 255, 0.3)']}
            style={styles.costContainer}
          >
            <Text style={styles.costTitle}>Estimated Cost</Text>
            <Text style={styles.costAmount}>€120</Text>
            <Text style={styles.costNote}>*Confidence boost included</Text>
          </LinearGradient>
        </LinearGradient>

        {/* Try Again Button */}
        <TouchableOpacity
          style={styles.tryAgainButton}
          onPress={handleTryAgain}
          activeOpacity={0.8}
        >
          <View style={styles.buttonContent}>
            <Ionicons name="refresh" size={20} color="#a855f7" />
            <Text style={styles.buttonText}>Upload Again</Text>
          </View>
        </TouchableOpacity>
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
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 32,
  },
  resultCard: {
    borderRadius: 24,
    padding: 32,
    marginBottom: 32,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.1)',
  },
  assessmentContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  assessmentText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 16,
  },
  assessmentSubtext: {
    fontSize: 18,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  tipsContainer: {
    gap: 16,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 16,
    padding: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  tipIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 14,
    color: '#6b7280',
  },
  costContainer: {
    alignItems: 'center',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  costTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  costAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: '#059669',
    marginBottom: 8,
  },
  costNote: {
    fontSize: 14,
    color: '#6b7280',
  },
  tryAgainButton: {
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#e9d5ff',
    backgroundColor: 'rgba(248, 244, 255, 0.5)',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#a855f7',
    marginLeft: 8,
  },
});