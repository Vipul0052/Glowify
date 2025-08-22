import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const sparkleAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Sparkle animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(sparkleAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(sparkleAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Rotation animation
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();

    // Progress animation
    const timer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 1.5;
        if (newProgress >= 100) {
          setTimeout(onComplete, 800);
          return 100;
        }
        return newProgress;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress / 100,
      duration: 80,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const sparkleScale = sparkleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.2],
  });

  const sparkleOpacity = sparkleAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.6, 1, 0.6],
  });

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <LinearGradient
      colors={['#f8f4ff', '#fef7f7', '#f0fdfa']}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Main Animation Circle */}
        <View style={styles.animationContainer}>
          <LinearGradient
            colors={['#e9d5ff', '#fce7f3', '#fed7aa']}
            style={styles.outerCircle}
          >
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.8)', 'rgba(255, 255, 255, 0.4)']}
              style={styles.innerCircle}
            >
              <Animated.View
                style={[
                  styles.iconContainer,
                  {
                    transform: [
                      { scale: sparkleScale },
                    ],
                    opacity: sparkleOpacity,
                  },
                ]}
              >
                <Ionicons name="sparkles" size={48} color="#a855f7" />
              </Animated.View>
            </LinearGradient>

            {/* Floating sparkles */}
            <Animated.View style={[styles.floatingSparkle, styles.sparkle1, { opacity: sparkleOpacity }]}>
              <View style={styles.sparklePoint} />
            </Animated.View>
            <Animated.View style={[styles.floatingSparkle, styles.sparkle2, { opacity: sparkleOpacity }]}>
              <View style={styles.sparklePoint} />
            </Animated.View>
            <Animated.View style={[styles.floatingSparkle, styles.sparkle3, { opacity: sparkleOpacity }]}>
              <View style={styles.sparklePoint} />
            </Animated.View>
          </LinearGradient>

          {/* Rotating border */}
          <Animated.View
            style={[
              styles.rotatingBorder,
              {
                transform: [{ rotate: rotation }],
              },
            ]}
          />
        </View>

        {/* Text */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Analyzing your glow…</Text>
          <Text style={styles.subtitle}>Discovering your inner sparkle ✨</Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBackground}>
            <Animated.View style={[styles.progressBar, { width: progressWidth }]}>
              <LinearGradient
                colors={['#a855f7', '#ec4899']}
                style={styles.progressGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              />
            </Animated.View>
          </View>
          <Text style={styles.progressText}>{Math.round(progress)}%</Text>
        </View>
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  animationContainer: {
    position: 'relative',
    marginBottom: 48,
  },
  outerCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  innerCircle: {
    width: 128,
    height: 128,
    borderRadius: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingSparkle: {
    position: 'absolute',
    width: 8,
    height: 8,
  },
  sparkle1: {
    top: 32,
    left: 32,
  },
  sparkle2: {
    bottom: 48,
    right: 40,
  },
  sparkle3: {
    top: 64,
    right: 24,
  },
  sparklePoint: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fbbf24',
  },
  rotatingBorder: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: 'rgba(168, 85, 247, 0.3)',
    borderTopColor: '#a855f7',
    top: -10,
    left: -10,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#6b7280',
    textAlign: 'center',
  },
  progressContainer: {
    width: '100%',
    maxWidth: 280,
    alignItems: 'center',
  },
  progressBackground: {
    width: '100%',
    height: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 6,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  progressBar: {
    height: '100%',
    borderRadius: 6,
  },
  progressGradient: {
    flex: 1,
    borderRadius: 6,
  },
  progressText: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 12,
    fontWeight: '600',
  },
});