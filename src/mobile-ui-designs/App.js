import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import UploadScreen from './components/UploadScreen';
import LoadingScreen from './components/LoadingScreen';
import ResultsScreen from './components/ResultsScreen';
import Footer from './components/Footer';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('upload');
  const [uploads, setUploads] = useState([false, false, false]);

  const handleUpload = (index) => {
    const newUploads = [...uploads];
    newUploads[index] = true;
    setUploads(newUploads);
  };

  const handleNext = () => {
    setCurrentScreen('loading');
  };

  const handleLoadingComplete = () => {
    setCurrentScreen('results');
  };

  const handleTryAgain = () => {
    setUploads([false, false, false]);
    setCurrentScreen('upload');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'upload':
        return (
          <UploadScreen
            uploads={uploads}
            onUpload={handleUpload}
            onNext={handleNext}
          />
        );
      case 'loading':
        return <LoadingScreen onComplete={handleLoadingComplete} />;
      case 'results':
        return <ResultsScreen onTryAgain={handleTryAgain} />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaProvider>
      <LinearGradient
        colors={['#f8f4ff', '#ffffff', '#fef7f7']}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.content}>
            {renderScreen()}
          </View>
          <Footer />
        </SafeAreaView>
        <StatusBar style="dark" backgroundColor="#f8f4ff" />
      </LinearGradient>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});