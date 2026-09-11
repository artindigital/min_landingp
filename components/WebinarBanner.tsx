import React, { useState } from 'react';
import { X, Calendar, ExternalLink } from 'lucide-react';

const WebinarBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative z-50 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white" style={{ height: '96px' }}>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIi8+PC9zdmc+')] opacity-50"></div>

      <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center justify-center">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5 text-center sm:text-left">
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 shrink-0">
            <Calendar size={16} />
            <span className="font-bold text-sm">Ends 25th September</span>
          </div>

          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-bold leading-tight">
              10% Final Bird Discount available now
            </span>
            <span className="text-white/80 text-xs sm:text-sm font-medium mt-0.5">
              Secure your place before the 25th of September.
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-6 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 transition-colors"
          aria-label="Close banner"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default WebinarBanner;
