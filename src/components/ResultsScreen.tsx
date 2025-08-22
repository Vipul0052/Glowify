import { Button } from './ui/button';
import { Card } from './ui/card';
import { Moon, Sparkles, Heart, RotateCcw } from 'lucide-react';

interface ResultsScreenProps {
  onTryAgain: () => void;
}

export function ResultsScreen({ onTryAgain }: ResultsScreenProps) {
  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-purple-50/30 to-white">
      <div className="flex-1 px-6 pt-8 pb-6">
        <Card className="p-8 mb-8 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 border-purple-100 shadow-xl rounded-3xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl mb-4 text-gray-900 leading-relaxed">
              Looks like you skipped sleep since 2015 😴
            </h2>
            <p className="text-gray-600 text-lg">But don't worry, we've got the perfect glow-up plan!</p>
          </div>

          <div className="space-y-6 mb-8">
            <h3 className="text-xl text-gray-900">Suggested Glow Tips</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white/80 rounded-2xl border border-purple-100 shadow-sm backdrop-blur-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center">
                  <Moon className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-gray-900 text-base">Beauty Sleep Reset</p>
                  <p className="text-sm text-gray-600">8 hours of pure glow magic</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white/80 rounded-2xl border border-emerald-100 shadow-sm backdrop-blur-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-gray-900 text-base">Radiance Boost</p>
                  <p className="text-sm text-gray-600">Illuminate your natural glow</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white/80 rounded-2xl border border-pink-100 shadow-sm backdrop-blur-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <p className="text-gray-900 text-base">Self-Love Package</p>
                  <p className="text-sm text-gray-600">Because you're already gorgeous</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center bg-white/60 rounded-2xl p-6 backdrop-blur-sm border border-white/50">
            <h3 className="text-xl mb-3 text-gray-900">Estimated Cost</h3>
            <p className="text-4xl text-emerald-600 mb-2">€120</p>
            <p className="text-sm text-gray-600">*Confidence boost included</p>
          </div>
        </Card>

        <Button 
          onClick={onTryAgain}
          variant="outline"
          className="w-full py-5 rounded-2xl text-lg border-2 border-purple-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-300 shadow-lg hover:shadow-xl"
          size="lg"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Upload Again
        </Button>
      </div>
    </div>
  );
}