
// Fix: Added ExerciseSession interface to resolve the import error in StatsView.tsx
export interface ExerciseSession {
  date: string;
  weight: string;
  reps: string;
}

export interface Exercise {
  id: string;
  muscleGroup: string;
  name: string;
  reps: string;
  weight: string;
  sets: string;
  notes?: string;
  isActive: boolean;
  order: number;
  // Fix: Added history property to support progress tracking in StatsView
  history?: ExerciseSession[];
}

export type MuscleGroup = 
  | 'Chest' 
  | 'Back' 
  | 'Delts' 
  | 'Biceps' 
  | 'Triceps' 
  | 'Legs' 
  | 'Abs' 
  | 'Other';