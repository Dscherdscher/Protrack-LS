
import React, { useState } from 'react';
import { Exercise } from '../types';
import { getMuscleGroupColor, getMuscleRowBg } from '../lib/utils';
import { Reorder, useDragControls, AnimatePresence, motion } from 'framer-motion';

interface Props {
  exercises: Exercise[];
  isEditMode: boolean;
  onUpdate: (id: string, updates: Partial<Exercise>) => void;
  onDelete: (id: string) => void;
  onToggleHighlight: (id: string) => void;
  onReorder: (newOrder: Exercise[]) => void;
}

const ExerciseTable: React.FC<Props> = ({ exercises, isEditMode, onUpdate, onDelete, onToggleHighlight, onReorder }) => {
  
  const adjustValue = (ex: Exercise, field: 'reps' | 'weight', delta: number) => {
    const currentValue = ex[field].toString().replace(/[^\d]/g, '');
    const current = parseInt(currentValue) || 0;
    const min = field === 'weight' ? 1 : 0;
    const max = field === 'weight' ? 999 : 99;
    let next = Math.max(min, current + delta);
    if (next > max) next = max;
    onUpdate(ex.id, { [field]: next.toString() });
  };

  return (
    <Reorder.Group 
      axis="y" 
      values={exercises} 
      onReorder={onReorder}
      className="flex flex-col gap-2.5 pb-24"
    >
      {exercises.map((ex) => (
        <ExerciseRow 
          key={ex.id} 
          ex={ex} 
          isEditMode={isEditMode}
          onUpdate={onUpdate} 
          onDelete={onDelete} 
          onToggleHighlight={onToggleHighlight}
          adjustValue={adjustValue}
        />
      ))}
    </Reorder.Group>
  );
};

const ExerciseRow = ({ ex, isEditMode, onUpdate, onDelete, onToggleHighlight, adjustValue }: any) => {
  const [showDetails, setShowDetails] = useState(false);
  const dragControls = useDragControls();

  const hasNotes = ex.notes && ex.notes.trim() !== "";

  const handleDragStart = (e: React.PointerEvent) => {
    if (isEditMode) {
      dragControls.start(e);
    }
  };

  const handleManualInputChange = (field: 'reps' | 'weight' | 'sets', val: string) => {
    const cleaned = val.replace(/\D/g, '');
    if (cleaned === '') {
      onUpdate(ex.id, { [field]: '' });
      return;
    }
    const num = parseInt(cleaned);
    const max = field === 'weight' ? 999 : (field === 'reps' ? 99 : 9);
    const min = field === 'weight' ? 1 : 0;
    onUpdate(ex.id, { [field]: Math.max(min, Math.min(max, num)).toString() });
  };

  const rowBgClass = getMuscleRowBg(ex.muscleGroup);

  return (
    <Reorder.Item
      value={ex}
      id={ex.id}
      dragControls={dragControls}
      dragListener={false} 
      className={`relative flex flex-col gap-1 rounded-xl px-2.5 py-2.5 transition-all duration-300 select-none touch-pan-y ${rowBgClass} ${
        ex.isActive && !isEditMode ? 'ring-1 ring-white/10' : ''
      }`}
      whileDrag={{ 
        scale: 1.04, 
        backgroundColor: "#18181b",
        borderColor: "rgba(255, 255, 255, 0.4)",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.9)",
        zIndex: 9999
      }}
    >
      <div className="flex items-center gap-2">
        <AnimatePresence mode="popLayout">
          {isEditMode && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center gap-2"
            >
              <button 
                onClick={() => onToggleHighlight(ex.id)}
                onPointerDown={(e) => e.stopPropagation()}
                className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                  ex.isActive 
                    ? 'bg-white border-white text-zinc-950 shadow-sm' 
                    : 'bg-zinc-800/80 border-zinc-600 text-transparent hover:border-zinc-400'
                }`}
              >
                <CheckIcon />
              </button>

              <div 
                onPointerDown={handleDragStart}
                className="flex-shrink-0 cursor-grab active:cursor-grabbing p-1 text-zinc-600 hover:text-zinc-400 touch-none"
              >
                <GripIcon />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <span className={`flex-shrink-0 text-[8px] px-1 py-0.5 rounded-md font-black uppercase tracking-tight border shadow-sm ${getMuscleGroupColor(ex.muscleGroup)}`}>
          {ex.muscleGroup.substring(0, 3)}
        </span>

        <div className="flex-1 min-w-0 flex items-center gap-2">
          {isEditMode ? (
            <input 
              type="text"
              value={ex.name}
              onChange={(e) => onUpdate(ex.id, { name: e.target.value })}
              onPointerDown={(e) => e.stopPropagation()} 
              className="bg-zinc-800/30 border border-white/5 rounded-md px-1 focus:ring-1 focus:ring-white/20 text-zinc-100 font-bold text-sm p-0 w-full truncate placeholder:text-zinc-800"
              placeholder="Exercise..."
            />
          ) : (
            <div 
              className={`text-zinc-100 font-bold text-sm truncate pl-1 py-1 w-full flex items-center gap-2 ${hasNotes ? 'cursor-pointer active:opacity-60' : 'cursor-default'}`}
              onClick={() => {
                if (hasNotes) {
                  setShowDetails(!showDetails);
                }
              }}
            >
              {ex.name}
              {hasNotes && <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 ml-auto" onPointerDown={(e) => e.stopPropagation()}>
          <div className={`flex items-center px-1.5 py-1 rounded-lg border transition-all ${
            ex.isActive && !isEditMode ? 'bg-zinc-100 border-zinc-100' : 'bg-zinc-800/60 border-white/10'
          }`}>
            {isEditMode ? (
              <input 
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={ex.sets}
                onChange={(e) => handleManualInputChange('sets', e.target.value)}
                className="bg-transparent w-4 text-center focus:outline-none text-sm font-black p-0 text-zinc-100"
              />
            ) : (
              <span className={`text-sm font-black w-4 text-center ${ex.isActive ? 'text-zinc-950' : 'text-zinc-100'}`}>
                {ex.sets || '0'}
              </span>
            )}
          </div>

          <div className={`flex items-center border rounded-lg overflow-hidden transition-all ${
            ex.isActive && !isEditMode ? 'bg-zinc-100 border-zinc-100' : 'bg-zinc-800 border-zinc-700'
          }`}>
            <button onClick={() => adjustValue(ex, 'reps', -1)} className={`w-5 h-8 flex items-center justify-center text-xs font-black transition-colors ${ex.isActive && !isEditMode ? 'text-zinc-950 hover:bg-black/5' : 'text-zinc-400 hover:bg-white/5'}`}>-</button>
            <input type="text" inputMode="numeric" readOnly={!isEditMode} maxLength={2} value={ex.reps} onChange={(e) => handleManualInputChange('reps', e.target.value)} className={`bg-transparent w-6 text-center focus:outline-none text-sm font-black p-0 ${ex.isActive && !isEditMode ? 'text-zinc-950' : 'text-zinc-100'} ${!isEditMode ? 'cursor-default' : 'cursor-text'}`} />
            <button onClick={() => adjustValue(ex, 'reps', 1)} className={`w-5 h-8 flex items-center justify-center text-xs font-black transition-colors ${ex.isActive && !isEditMode ? 'text-zinc-950 hover:bg-black/5' : 'text-zinc-400 hover:bg-white/5'}`}>+</button>
          </div>

          <div className={`flex items-center border rounded-lg overflow-hidden transition-all ${
            ex.isActive && !isEditMode ? 'bg-zinc-100 border-zinc-100' : 'bg-zinc-800 border-zinc-700'
          }`}>
            <button onClick={() => adjustValue(ex, 'weight', -1)} className={`w-5 h-8 flex items-center justify-center text-xs font-black transition-colors ${ex.isActive && !isEditMode ? 'text-zinc-950 hover:bg-black/5' : 'text-zinc-400 hover:bg-white/5'}`}>-</button>
            <input type="text" inputMode="numeric" readOnly={!isEditMode} maxLength={3} value={ex.weight} onChange={(e) => handleManualInputChange('weight', e.target.value)} className={`bg-transparent w-8 text-center focus:outline-none text-sm font-black p-0 ${ex.isActive && !isEditMode ? 'text-zinc-950' : 'text-zinc-100'} ${!isEditMode ? 'cursor-default' : 'cursor-text'}`} placeholder="0" />
            <button onClick={() => adjustValue(ex, 'weight', 1)} className={`w-5 h-8 flex items-center justify-center text-xs font-black transition-colors ${ex.isActive && !isEditMode ? 'text-zinc-950 hover:bg-black/5' : 'text-zinc-400 hover:bg-white/5'}`}>+</button>
          </div>
        </div>

        <AnimatePresence>
          {isEditMode && (
            <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} onClick={() => onDelete(ex.id)} onPointerDown={(e) => e.stopPropagation()} className="flex-shrink-0 p-1 text-red-500 hover:text-red-400 transition-colors ml-1" >
              <TrashIcon />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence initial={false}>
        {(showDetails || isEditMode) && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-2 pb-2 px-1">
              {(isEditMode || (ex.notes && ex.notes.trim() !== "")) && (
                <div className="px-1">
                  <input 
                    type="text"
                    value={ex.notes || ''}
                    readOnly={!isEditMode}
                    onChange={(e) => onUpdate(ex.id, { notes: e.target.value })}
                    onPointerDown={(e) => e.stopPropagation()}
                    placeholder={isEditMode ? "Notizen hinzufügen..." : ""}
                    className={`w-full text-[10px] outline-none transition-colors rounded-lg px-2 py-1.5 ${
                      isEditMode 
                      ? 'bg-zinc-950/30 border border-white/5 text-zinc-400 focus:border-zinc-700 placeholder:text-zinc-800' 
                      : 'bg-transparent border-none text-zinc-500 cursor-default italic'
                    }`}
                  />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Reorder.Item>
  );
};

const GripIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="5" r="1"></circle><circle cx="9" cy="12" r="1"></circle><circle cx="9" cy="19" r="1"></circle><circle cx="15" cy="5" r="1"></circle><circle cx="15" cy="12" r="1"></circle><circle cx="15" cy="19" r="1"></circle></svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
);

export default ExerciseTable;
