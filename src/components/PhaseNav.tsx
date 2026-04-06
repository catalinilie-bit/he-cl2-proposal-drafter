'use client';

import { Phase } from '@/types';

const phases: { id: Phase; label: string; icon: string }[] = [
  { id: 0, label: 'Welcome', icon: '0' },
  { id: 1, label: 'Idea & Matching', icon: '1' },
  { id: 2, label: 'Call Description', icon: '2' },
  { id: 3, label: 'Requirements', icon: '3' },
  { id: 4, label: 'Questionnaire', icon: '4' },
  { id: 5, label: 'Concept', icon: '5' },
  { id: 6, label: 'Drafting', icon: '6' },
  { id: 7, label: 'Assessment', icon: '7' },
];

interface PhaseNavProps {
  currentPhase: Phase;
  onPhaseChange: (phase: Phase) => void;
  isPhase7Unlocked: boolean;
}

export default function PhaseNav({ currentPhase, onPhaseChange, isPhase7Unlocked }: PhaseNavProps) {
  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-2 overflow-x-auto">
      <div className="flex items-center gap-1 min-w-max">
        {phases.map((phase) => {
          const isActive = currentPhase === phase.id;
          const isLocked = phase.id === 7 && !isPhase7Unlocked;
          return (
            <button
              key={phase.id}
              onClick={() => !isLocked && onPhaseChange(phase.id)}
              disabled={isLocked}
              className={`
                flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap
                ${isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : isLocked
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }
              `}
            >
              <span className={`
                w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                ${isActive ? 'bg-blue-500 text-white' : isLocked ? 'bg-gray-200 text-gray-400' : 'bg-gray-200 text-gray-600'}
              `}>
                {isLocked ? '🔒' : phase.icon}
              </span>
              <span className="hidden md:inline">{phase.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
