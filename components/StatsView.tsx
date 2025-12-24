
import React, { useMemo } from 'react';
import { Exercise, ExerciseSession } from '../types';
import { getMuscleGroupColor } from '../lib/utils';

interface Props {
  exercises: Exercise[];
  onBack: () => void;
}

const StatsView: React.FC<Props> = ({ exercises, onBack }) => {
  // 1. Daten nach Datum gruppieren für das Tagesvolumen
  const dailyStats = useMemo(() => {
    const dailyVolumeMap: Record<string, number> = {};
    
    exercises.forEach(ex => {
      (ex.history || []).forEach(session => {
        const weight = parseFloat(session.weight) || 0;
        const reps = parseInt(session.reps) || 0;
        const sets = parseInt(ex.sets) || 1;
        const volume = weight * reps * sets;
        
        dailyVolumeMap[session.date] = (dailyVolumeMap[session.date] || 0) + volume;
      });
    });

    return Object.entries(dailyVolumeMap)
      .map(([date, volume]) => ({ date, volume }))
      .sort((a, b) => {
        const [d1, m1, y1] = a.date.split('.').map(Number);
        const [d2, m2, y2] = b.date.split('.').map(Number);
        return new Date(y1, m1 - 1, d1).getTime() - new Date(y2, m2 - 1, d2).getTime();
      })
      .slice(-10); // Die letzten 10 Trainingstage
  }, [exercises]);

  const maxDailyVolume = Math.max(...dailyStats.map(d => d.volume), 1);

  return (
    <div className="max-w-2xl mx-auto px-5 py-8 pb-32 bg-zinc-950 min-h-screen">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-xl font-black tracking-tighter text-white uppercase leading-none mb-1">Performance Stats</h1>
          <p className="text-[10px] uppercase font-bold text-zinc-600 tracking-[0.25em]">Volumenanalyse & Progress</p>
        </div>
        <button 
          onClick={onBack}
          className="p-3 bg-zinc-900 border border-zinc-800 rounded-2xl text-zinc-400 hover:text-white transition-all active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      {/* Sektion 1: Volumen pro Trainingseinheit */}
      <section className="mb-12">
        <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-6 ml-2">Gesamtvolumen / Tag (kg)</h2>
        <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6">
          <div className="flex items-end justify-between h-52 gap-2">
            {dailyStats.map((day, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full">
                <div className="flex-1 w-full flex flex-col justify-end gap-1">
                  <span className="text-[7px] font-black text-zinc-400 text-center whitespace-nowrap mb-0.5">
                    {Math.round(day.volume)}
                  </span>
                  <div className="w-full bg-zinc-800 rounded-t-lg relative group overflow-hidden flex-shrink-0" style={{ height: `${(day.volume / maxDailyVolume) * 100}%`, minHeight: '2px' }}>
                    <div 
                      className="absolute bottom-0 left-0 w-full bg-emerald-500/40 border-t border-emerald-500/50 transition-all duration-700 h-full"
                    />
                  </div>
                </div>
                <span className="text-[8px] font-bold text-zinc-600 rotate-45 mt-3 origin-left whitespace-nowrap">{day.date.split('.')[0] + '.' + day.date.split('.')[1]}</span>
              </div>
            ))}
            {dailyStats.length === 0 && (
              <div className="w-full h-full flex items-center justify-center text-[10px] font-bold text-zinc-800 uppercase tracking-widest italic">
                No data yet
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sektion 2: Verlauf pro Übung */}
      <section>
        <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-6 ml-2">Progress pro Übung</h2>
        <div className="space-y-4">
          {exercises
            .filter(ex => ex.history && ex.history.length > 1)
            .map(ex => {
              const volumes = (ex.history || []).map(h => 
                (parseFloat(h.weight) || 0) * (parseInt(h.reps) || 0) * (parseInt(ex.sets) || 1)
              );
              const latestVolume = volumes[volumes.length - 1];
              const maxVol = Math.max(...volumes, 1);
              const minVol = Math.min(...volumes);
              
              // SVG drawing parameters
              const padding = 5;
              const chartHeight = 30;
              
              return (
                <div key={ex.id} className="bg-zinc-900/80 border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1 min-w-0 mr-4">
                      <span className="block text-[11px] font-black text-white uppercase tracking-tight mb-0.5 truncate">{ex.name}</span>
                      <span className={`text-[8px] px-1 py-0.5 rounded font-black uppercase border ${getMuscleGroupColor(ex.muscleGroup)}`}>
                        {ex.muscleGroup}
                      </span>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="flex items-center justify-end gap-1.5 mb-0.5">
                         <span className="text-sm font-black text-white">{Math.round(latestVolume)}<span className="text-[8px] text-zinc-500 ml-0.5">KG</span></span>
                         <span className={`text-[10px] font-bold px-1 rounded ${volumes[volumes.length-1] >= volumes[0] ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>
                           {volumes[volumes.length-1] >= volumes[0] ? '↑' : '↓'}
                           {Math.round(((volumes[volumes.length-1] - volumes[0]) / (volumes[0] || 1)) * 100)}%
                         </span>
                      </div>
                      <span className="block text-[8px] font-black text-zinc-600 uppercase tracking-widest">Aktuelles Volumen</span>
                    </div>
                  </div>

                  {/* Sparkline-Chart mit SVG und Datenbeschriftungen */}
                  <div className="h-24 w-full mt-2 relative">
                    <svg viewBox={`0 0 100 ${chartHeight}`} className="w-full h-full overflow-visible" preserveAspectRatio="none">
                      {/* Line Path */}
                      <path 
                        d={`M ${volumes.map((v, i) => `${(i / (volumes.length - 1)) * 100},${chartHeight - ((v - minVol * 0.7) / (maxVol - minVol * 0.7 || 1)) * (chartHeight - padding)}`).join(' L ')}`}
                        fill="none"
                        stroke="white"
                        strokeWidth="1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="opacity-20"
                      />
                      {/* Dots and Labels for each data point */}
                      {volumes.map((v, i) => {
                        const x = (i / (volumes.length - 1)) * 100;
                        const y = chartHeight - ((v - minVol * 0.7) / (maxVol - minVol * 0.7 || 1)) * (chartHeight - padding);
                        
                        return (
                          <g key={i}>
                            {/* Value Text above dot */}
                            <text 
                              x={x} 
                              y={y - 3} 
                              textAnchor="middle" 
                              className="fill-zinc-500 font-black" 
                              style={{ fontSize: '3px' }}
                            >
                              {Math.round(v)}
                            </text>
                            {/* Data Point Dot */}
                            <circle 
                              cx={x}
                              cy={y}
                              r="1"
                              className={i === volumes.length - 1 ? "fill-emerald-500" : "fill-white/30"}
                            />
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                  <div className="flex justify-between mt-2 text-[8px] font-bold text-zinc-700 uppercase tracking-widest border-t border-white/5 pt-2">
                    <div className="flex flex-col">
                      <span>Start: {ex.history?.[0]?.date}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span>Ende: {ex.history?.[ex.history.length-1]?.date}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          
          {exercises.every(ex => !ex.history || ex.history.length < 2) && (
            <div className="py-16 text-center border border-dashed border-zinc-900 rounded-3xl">
              <p className="text-zinc-800 text-[10px] uppercase font-black tracking-[0.3em]">Benötigt mind. 2 Einträge pro Übung</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default StatsView;
