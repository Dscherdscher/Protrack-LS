
export const getMuscleGroupColor = (muscle: string): string => {
  const m = muscle.toLowerCase();
  // Legs remains purple
  if (m.includes('legs')) return 'bg-purple-500/30 text-purple-300 border-purple-500/40';
  
  // All other muscle groups use the orange theme (Biceps/BIC)
  return 'bg-orange-500/30 text-orange-300 border-orange-500/40';
};

export const getMuscleRowBg = (muscle: string): string => {
  const m = muscle.toLowerCase();
  
  // Legs remains purple theme
  if (m.includes('legs')) {
    return 'bg-purple-950/40 border-l-4 border-l-purple-500 border-y-zinc-800 border-r-zinc-800 shadow-[inset_10px_0_20px_rgba(168,85,247,0.1)]';
  }
  
  // All other muscle groups use the orange theme (Biceps/BIC)
  return 'bg-orange-950/40 border-l-4 border-l-orange-500 border-y-zinc-800 border-r-zinc-800 shadow-[inset_10px_0_20px_rgba(249,115,22,0.1)]';
};
