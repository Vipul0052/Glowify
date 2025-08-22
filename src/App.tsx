import { useState } from 'react';
import { UploadScreen } from './components/UploadScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { Footer } from './components/Footer';

type Screen = 'upload' | 'loading' | 'results';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('upload');
  const [uploads, setUploads] = useState([false, false, false]);

  const handleUpload = (index: number) => {
    // Simulate file upload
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/20 via-white to-pink-50/20 flex flex-col max-w-sm mx-auto relative">
      <div className="flex-1 overflow-auto">
        {currentScreen === 'upload' && (
          <UploadScreen 
            uploads={uploads}
            onUpload={handleUpload}
            onNext={handleNext}
          />
        )}
        
        {currentScreen === 'loading' && (
          <LoadingScreen onComplete={handleLoadingComplete} />
        )}
        
        {currentScreen === 'results' && (
          <ResultsScreen onTryAgain={handleTryAgain} />
        )}
      </div>
      
      <Footer />
    </div>
  );
}