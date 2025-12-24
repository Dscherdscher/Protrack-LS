
import React, { useState, useEffect } from 'react';
import { Exercise } from '../types';
import ExerciseTable from './ExerciseTable';
import AddExerciseModal from './AddExerciseModal';

interface Props {
  exercises: Exercise[];
  onUpdate: (id: string, updates: Partial<Exercise>) => void;
  onDelete: (id: string) => void;
  onAdd: (ex: Omit<Exercise, 'id' | 'order'>) => void;
  onToggleHighlight: (id: string) => void;
  onReorder: (newOrder: Exercise[]) => void;
}

const WorkoutDashboard: React.FC<Props> = ({ 
  exercises, 
  onUpdate, 
  onDelete, 
  onAdd, 
  onToggleHighlight,
  onReorder
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  const [filterActive, setFilterActive] = useState(() => {
    return localStorage.getItem('protrack_filter_active') === 'true';
  });
  const [isEditMode, setIsEditMode] = useState(() => {
    return localStorage.getItem('protrack_edit_mode') === 'true';
  });
  
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem('protrack_filter_active', filterActive.toString());
  }, [filterActive]);

  useEffect(() => {
    localStorage.setItem('protrack_edit_mode', isEditMode.toString());
  }, [isEditMode]);

  useEffect(() => {
    setShowSaved(true);
    const timer = setTimeout(() => setShowSaved(false), 2000);
    return () => clearTimeout(timer);
  }, [exercises]);

  const displayedExercises = filterActive 
    ? exercises.filter(e => e.isActive) 
    : exercises;

  return (
    <div className="max-w-2xl mx-auto px-5 py-8 pb-40 selection:bg-zinc-800">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-lg font-black tracking-tight text-white uppercase leading-none">ProTrack LS</h1>
            <div className={`transition-opacity duration-500 flex items-center gap-1.5 ${showSaved ? 'opacity-100' : 'opacity-0'}`}>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[8px] font-black uppercase tracking-widest text-emerald-500/80">Sync</span>
            </div>
          </div>
          <p className="text-[10px] uppercase font-bold text-zinc-600 tracking-[0.25em] leading-none">
            {isEditMode ? 'Manage Stack' : filterActive ? 'Focus Mode' : 'Training Registry'}
          </p>
        </div>
        
        <div className="flex gap-2 items-center">
          {/* Edit Mode Button */}
          <button 
            onClick={() => setIsEditMode(!isEditMode)}
            className={`p-2.5 rounded-xl transition-all border ${
              isEditMode 
                ? 'bg-red-500/10 border-red-500/20 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.1)]' 
                : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-white'
            }`}
            title="Sort and Manage"
          >
            <SettingsIcon />
          </button>
          
          {/* Filter Focus Button */}
          <button 
            onClick={() => setFilterActive(!filterActive)}
            className={`px-3 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border ${
              filterActive 
                ? 'bg-zinc-100 border-zinc-50 text-zinc-950 shadow-xl shadow-white/5' 
                : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-white'
            }`}
          >
            {filterActive ? 'All' : 'Focus'}
          </button>
        </div>
      </div>

      <ExerciseTable 
        exercises={displayedExercises}
        isEditMode={isEditMode}
        onUpdate={onUpdate}
        onDelete={onDelete}
        onToggleHighlight={onToggleHighlight}
        onReorder={onReorder}
      />
      
      {displayedExercises.length === 0 && (
        <div className="py-24 text-center border border-dashed border-zinc-900 rounded-3xl">
          <p className="text-zinc-800 text-[10px] uppercase font-black tracking-[0.5em]">Empty Stack</p>
        </div>
      )}

      <button 
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-10 right-6 w-14 h-14 bg-zinc-100 text-zinc-950 rounded-2xl shadow-2xl flex items-center justify-center transition-all active:scale-90 hover:bg-white z-40 border-t border-white/20"
      >
        <PlusIcon />
      </button>

      {isAddModalOpen && (
        <AddExerciseModal 
          onClose={() => setIsAddModalOpen(false)} 
          onSubmit={(ex) => {
            onAdd(ex);
            setIsAddModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

const SettingsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9"></line><line x1="4" y1="15" x2="20" y2="15"></line><circle cx="8" cy="9" r="2"></circle><circle cx="16" cy="15" r="2"></circle></svg>
);

export default WorkoutDashboard;