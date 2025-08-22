import { AlertTriangle } from 'lucide-react';

export function Footer() {
  return (
    <div className="px-6 py-5 bg-gradient-to-r from-purple-50/50 via-pink-50/50 to-orange-50/50 backdrop-blur-sm border-t border-purple-100/50">
      <div className="flex items-center justify-center gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-500" />
        <p className="text-sm text-gray-500 text-center">
          This is not medical advice.
        </p>
      </div>
    </div>
  );
}