
import React, { useState, useEffect, useRef } from 'react';
import { INITIAL_EXERCISES } from './constants';
import { Exercise } from './types';
import WorkoutDashboard from './components/WorkoutDashboard';
import UndoToast from './components/UndoToast';

const App: React.FC = () => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Undo state
  const [lastDeleted, setLastDeleted] = useState<{ exercise: Exercise; index: number } | null>(null);
  const [showUndo, setShowUndo] = useState(false);
  const undoTimeoutRef = useRef<number | null>(null);

  // Initialize data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('protrack_exercises');
    if (savedData) {
      try {
        setExercises(JSON.parse(savedData));
      } catch (e) {
        console.error("Failed to parse exercises", e);
        setExercises(INITIAL_EXERCISES);
      }
    } else {
      setExercises(INITIAL_EXERCISES);
    }
    setIsLoaded(true);
  }, []);

  // Persist data automatically on every state change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('protrack_exercises', JSON.stringify(exercises));
    }
  }, [exercises, isLoaded]);

  const addExercise = (newEx: Omit<Exercise, 'id' | 'order'>) => {
    const exercise: Exercise = {
      ...newEx,
      id: Math.random().toString(36).substr(2, 9),
      order: exercises.length > 0 ? Math.max(...exercises.map(e => e.order)) + 1 : 1
    };
    setExercises(prev => [...prev, exercise]);
  };

  const updateExercise = (id: string, updates: Partial<Exercise>) => {
    setExercises(prev => prev.map(ex => ex.id === id ? { ...ex, ...updates } : ex));
  };

  const reorderExercises = (newOrder: Exercise[]) => {
    setExercises(newOrder);
  };

  const deleteExercise = (id: string) => {
    const index = exercises.findIndex(ex => ex.id === id);
    if (index === -1) return;

    const exerciseToDelete = exercises[index];
    
    if (undoTimeoutRef.current) {
      window.clearTimeout(undoTimeoutRef.current);
    }

    setLastDeleted({ exercise: exerciseToDelete, index });
    setShowUndo(true);
    setExercises(prev => prev.filter(ex => ex.id !== id));

    undoTimeoutRef.current = window.setTimeout(() => {
      setShowUndo(false);
      setLastDeleted(null);
    }, 10000);
  };

  const undoDelete = () => {
    if (lastDeleted) {
      const { exercise, index } = lastDeleted;
      setExercises(prev => {
        const newExercises = [...prev];
        newExercises.splice(index, 0, exercise);
        return newExercises;
      });
      
      if (undoTimeoutRef.current) {
        window.clearTimeout(undoTimeoutRef.current);
      }
      setShowUndo(false);
      setLastDeleted(null);
    }
  };

  const toggleHighlight = (id: string) => {
    setExercises(prev => prev.map(ex => 
      ex.id === id ? { ...ex, isActive: !ex.isActive } : ex
    ));
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 antialiased flex flex-col">
      <main className="flex-1 overflow-y-auto">
        <WorkoutDashboard 
          exercises={exercises}
          onUpdate={updateExercise}
          onDelete={deleteExercise}
          onAdd={addExercise}
          onToggleHighlight={toggleHighlight}
          onReorder={reorderExercises}
        />
      </main>

      {showUndo && lastDeleted && (
        <UndoToast 
          exerciseName={lastDeleted.exercise.name} 
          onUndo={undoDelete} 
          onClose={() => {
            setShowUndo(false);
            setLastDeleted(null);
          }}
        />
      )}
    </div>
  );
};

export default App;
