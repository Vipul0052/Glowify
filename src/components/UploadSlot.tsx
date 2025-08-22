import { Camera, Check } from 'lucide-react';

interface UploadSlotProps {
  title: string;
  uploaded: boolean;
  onUpload: () => void;
}

const pastelColors = [
  'from-purple-100 to-purple-50 border-purple-200', // lavender
  'from-emerald-100 to-emerald-50 border-emerald-200', // mint
  'from-orange-100 to-orange-50 border-orange-200', // peach
];

export function UploadSlot({ title, uploaded, onUpload }: UploadSlotProps) {
  const colorIndex = title === 'Front' ? 0 : title === 'Left' ? 1 : 2;
  const colorClass = pastelColors[colorIndex];

  return (
    <div 
      onClick={onUpload}
      className={`
        relative w-full aspect-[4/3] rounded-3xl border-2 
        flex flex-col items-center justify-center gap-4 cursor-pointer
        transition-all duration-300 hover:scale-[1.02] hover:shadow-lg
        ${uploaded 
          ? `bg-gradient-to-br ${colorClass} shadow-md` 
          : 'border-dashed border-gray-200 bg-gradient-to-br from-gray-50 to-white hover:border-gray-300 hover:shadow-md'
        }
      `}
    >
      <div className={`
        w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300
        ${uploaded 
          ? 'bg-white/80 shadow-sm backdrop-blur-sm' 
          : 'bg-white shadow-sm border border-gray-100'
        }
      `}>
        {uploaded ? (
          <Check className="w-7 h-7 text-emerald-600" />
        ) : (
          <Camera className="w-7 h-7 text-gray-400" />
        )}
      </div>
      
      <div className="text-center">
        <p className={`text-base ${uploaded ? 'text-gray-700' : 'text-gray-600'}`}>
          {title}
        </p>
        {uploaded && (
          <p className="text-sm text-emerald-600 mt-1">Uploaded ✓</p>
        )}
      </div>
    </div>
  );
}