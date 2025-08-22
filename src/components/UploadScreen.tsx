import { UploadSlot } from './UploadSlot';
import { Button } from './ui/button';
import { Sparkles } from 'lucide-react';

interface UploadScreenProps {
  uploads: boolean[];
  onUpload: (index: number) => void;
  onNext: () => void;
}

export function UploadScreen({ uploads, onUpload, onNext }: UploadScreenProps) {
  const allUploaded = uploads.every(Boolean);

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-purple-50/30 to-white">
      <div className="flex-1 px-6 pt-12 pb-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-8 h-8 text-purple-500" />
            <h1 className="text-4xl text-gray-900 tracking-tight">Glowify</h1>
          </div>
          <p className="text-gray-600 text-lg">Upload 3 photos of your face to begin.</p>
        </div>

        {/* Upload Slots */}
        <div className="space-y-6 mb-12">
          <UploadSlot 
            title="Front" 
            uploaded={uploads[0]}
            onUpload={() => onUpload(0)}
          />
          <UploadSlot 
            title="Left" 
            uploaded={uploads[1]}
            onUpload={() => onUpload(1)}
          />
          <UploadSlot 
            title="Right" 
            uploaded={uploads[2]}
            onUpload={() => onUpload(2)}
          />
        </div>

        {/* Analyze Button */}
        <Button 
          onClick={onNext}
          disabled={!allUploaded}
          className={`
            w-full py-6 rounded-2xl text-lg transition-all duration-300 shadow-lg
            ${allUploaded 
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white hover:shadow-xl hover:scale-[1.02]' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }
          `}
          size="lg"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          Analyze My Glow ✨
        </Button>
      </div>
    </div>
  );
}