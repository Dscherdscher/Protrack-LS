
import React, { useEffect, useState } from 'react';

interface Props {
  exerciseName: string;
  onUndo: () => void;
  onClose: () => void;
}

const UndoToast: React.FC<Props> = ({ exerciseName, onUndo, onClose }) => {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 10000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);
      
      if (elapsed >= duration) {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-32 left-1/2 -translate-x-1/2 w-[calc(100%-2.5rem)] max-w-md z-50 animate-in slide-in-from-bottom-6 duration-300">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-2xl overflow-hidden relative">
        {/* Progress Bar Background */}
        <div className="absolute bottom-0 left-0 w-full h-1.5 bg-zinc-800">
          <div 
            className="h-full bg-emerald-500 transition-all duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-5">
          <div className="flex flex-col">
            <span className="text-[11px] font-black uppercase tracking-widest text-zinc-500 mb-0.5">Exercise Removed</span>
            <span className="text-sm font-bold text-white truncate max-w-[220px]">{exerciseName || 'Unnamed'}</span>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={onUndo}
              className="px-5 py-2.5 bg-zinc-100 text-zinc-950 text-[11px] font-black uppercase tracking-widest rounded-xl hover:bg-white active:scale-95 transition-all shadow-lg"
            >
              Undo
            </button>
            <button 
              onClick={onClose}
              className="p-2 text-zinc-600 hover:text-zinc-400 transition-colors"
            >
              <CloseIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

export default UndoToast;
