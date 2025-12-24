
import { Exercise } from './types';

export const INITIAL_EXERCISES: Exercise[] = [
  { id: '1', muscleGroup: 'Chest', name: 'Bench Press BB', reps: '8', weight: '70', sets: '4', isActive: false, order: 1 },
  { id: '2', muscleGroup: 'Chest', name: 'Incline Machine', reps: '12', weight: '40', sets: '4', isActive: true, order: 2 },
  { id: '3', muscleGroup: 'Chest', name: 'Butterfly', reps: '15', weight: '35', sets: '4', isActive: true, order: 3 },
  { id: '4', muscleGroup: 'Back', name: 'Lat Pulldowns', reps: '10', weight: '55', sets: '4', isActive: true, order: 4 },
  { id: '6', muscleGroup: 'Back', name: 'T-Bar Rows', reps: '12', weight: '60', sets: '4', isActive: true, order: 6 },
  { id: '8', muscleGroup: 'Delts', name: 'Lateral Raises', reps: '16', weight: '7.5', sets: '4', isActive: true, order: 8 },
  { id: '9', muscleGroup: 'Biceps', name: 'Preacher Curls', reps: '12', weight: '20', sets: '4', isActive: true, order: 9 },
  { id: '11', muscleGroup: 'Triceps', name: 'Triceps Pushdowns', reps: '15', weight: '35', sets: '4', isActive: true, order: 11 },
  { id: '13', muscleGroup: 'Legs', name: 'Split Squats', reps: '12', weight: '10', sets: '5', isActive: true, order: 13 },
  { id: '14', muscleGroup: 'Legs', name: 'Hip Thrust', reps: '10', weight: '12.5', sets: '4', isActive: true, order: 14 },
  { id: '16', muscleGroup: 'Legs', name: 'Leg Extensions', reps: '8', weight: '60', sets: '4', isActive: true, order: 16 },
  { id: '17', muscleGroup: 'Abs', name: 'Crunches', reps: '16', weight: '', sets: '4', isActive: true, order: 17 },
  { id: '19', muscleGroup: 'Abs', name: 'Crunches Machine', reps: '15', weight: '35', sets: '4', isActive: true, order: 19 },
];
