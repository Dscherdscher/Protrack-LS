
import React, { useState } from 'react';
import { Exercise, MuscleGroup } from '../types';

interface Props {
  onClose: () => void;
  onSubmit: (ex: Omit<Exercise, 'id' | 'order'>) => void;
}

const AddExerciseModal: React.FC<Props> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState<Omit<Exercise, 'id' | 'order'>>({
    muscleGroup: 'Chest',
    name: '',
    reps: '',
    weight: '',
    sets: '',
    isActive: true,
  });

  const muscleGroups: MuscleGroup[] = ['Chest', 'Back', 'Delts', 'Biceps', 'Triceps', 'Legs', 'Abs', 'Other'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-950/80 backdrop-blur-sm p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-zinc-800 flex justify-between items-center">
          <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500">New Exercise</h2>
          <button onClick={onClose} className="p-2 text-zinc-600 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-5 space-y-6">
          <div className="flex flex-wrap gap-1.5">
            {muscleGroups.map(mg => (
              <button
                key={mg}
                type="button"
                onClick={() => setFormData({...formData, muscleGroup: mg})}
                className={`px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-tight border transition-all ${
                  formData.muscleGroup === mg 
                    ? 'bg-zinc-100 border-zinc-50 text-zinc-950' 
                    : 'bg-zinc-800 border-zinc-700 text-zinc-500'
                }`}
              >
                {mg}
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
             <label className="text-[9px] font-black uppercase tracking-widest text-zinc-600 ml-1">Name</label>
             <input 
               type="text" 
               autoFocus
               value={formData.name}
               onChange={(e) => setFormData({...formData, name: e.target.value})}
               className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-zinc-500 outline-none text-sm font-bold placeholder:text-zinc-800"
               placeholder="Bench Press..."
             />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black uppercase tracking-widest text-zinc-600 text-center block">Sets (1)</label>
              <input 
                type="text" 
                inputMode="numeric"
                maxLength={1}
                value={formData.sets}
                onChange={(e) => setFormData({...formData, sets: e.target.value})}
                className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl py-3 text-white text-center text-sm font-bold"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black uppercase tracking-widest text-zinc-600 text-center block">Reps (2)</label>
              <input 
                type="text" 
                inputMode="numeric"
                maxLength={2}
                value={formData.reps}
                onChange={(e) => setFormData({...formData, reps: e.target.value})}
                className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl py-3 text-white text-center text-sm font-bold"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black uppercase tracking-widest text-zinc-600 text-center block">KG (3)</label>
              <input 
                type="text" 
                inputMode="numeric"
                maxLength={3}
                value={formData.weight}
                onChange={(e) => setFormData({...formData, weight: e.target.value})}
                className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl py-3 text-white text-center text-sm font-bold"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-zinc-100 text-zinc-950 rounded-xl font-black uppercase tracking-widest text-[11px] shadow-lg active:scale-95 transition-all"
          >
            Add to Registry
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddExerciseModal;
