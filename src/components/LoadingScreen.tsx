import { Progress } from './ui/progress';
import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setTimeout(onComplete, 800);
          return 100;
        }
        return prev + 1.5;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="mb-12">
        <div className="relative">
          {/* Main circle */}
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-purple-200 via-pink-200 to-orange-200 flex items-center justify-center mb-8 relative overflow-hidden">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-white/80 to-white/40 flex items-center justify-center backdrop-blur-sm">
              <Sparkles className="w-12 h-12 text-purple-600 animate-pulse" />
            </div>
            
            {/* Sparkle animations */}
            <div className="absolute inset-0">
              <div className="absolute top-8 left-8 w-2 h-2 bg-yellow-300 rounded-full animate-ping opacity-60"></div>
              <div className="absolute bottom-12 right-10 w-1.5 h-1.5 bg-pink-300 rounded-full animate-ping opacity-70" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute top-16 right-6 w-1 h-1 bg-purple-300 rounded-full animate-ping opacity-80" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
          
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-4 border-purple-200/50 animate-spin" style={{ animationDuration: '3s' }}></div>
        </div>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-3xl mb-3 text-gray-900">Analyzing your glow…</h2>
        <p className="text-gray-600 text-lg">Discovering your inner sparkle ✨</p>
      </div>

      <div className="w-full max-w-xs">
        <div className="bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <Progress 
            value={progress} 
            className="h-3 bg-gray-100 [&>div]:bg-gradient-to-r [&>div]:from-purple-500 [&>div]:to-pink-500" 
          />
        </div>
        <p className="text-center text-base text-gray-600 mt-3">{Math.round(progress)}%</p>
      </div>
    </div>
  );
}