'use client';

import { Phase } from '@/types';

const phases: { id: Phase; label: string; short: string }[] = [
  { id: 0, label: 'Welcome', short: 'Welcome' },
  { id: 1, label: 'Idea & Matching', short: 'Match' },
  { id: 2, label: 'Call Description', short: 'Call' },
  { id: 3, label: 'Requirements', short: 'Req.' },
  { id: 4, label: 'Questionnaire', short: 'Q&A' },
  { id: 5, label: 'Concept', short: 'Concept' },
  { id: 6, label: 'Drafting', short: 'Draft' },
  { id: 7, label: 'Assessment', short: 'Assess' },
];

interface PhaseNavProps {
  currentPhase: Phase;
  onPhaseChange: (phase: Phase) => void;
  completedPhases: Set<number>;
  isPhase7Unlocked: boolean;
}

export default function PhaseNav({ currentPhase, onPhaseChange, completedPhases, isPhase7Unlocked }: PhaseNavProps) {
  const maxCompleted = Math.max(...Array.from(completedPhases), -1);
  const fillPercent = phases.length > 1 ? (maxCompleted / (phases.length - 1)) * 100 : 0;

  const canAccess = (phaseId: Phase): boolean => {
    if (phaseId === 0) return true;
    if (phaseId === 7) return isPhase7Unlocked || completedPhases.has(6);
    return completedPhases.has(phaseId - 1) || completedPhases.has(phaseId) || phaseId === currentPhase;
  };

  return (
    <nav className="bg-white border-b border-eu-border px-6 py-3">
      <div className="relative flex items-center justify-between max-w-5xl mx-auto">
        {/* Background connector line */}
        <div className="stepper-line" style={{ left: '2%', right: '2%' }}>
          <div className="stepper-line-fill" style={{ width: `${fillPercent}%` }} />
        </div>

        {phases.map((phase) => {
          const isCompleted = completedPhases.has(phase.id);
          const isCurrent = currentPhase === phase.id;
          const isLocked = !canAccess(phase.id);

          return (
            <button
              key={phase.id}
              onClick={() => !isLocked && onPhaseChange(phase.id)}
              disabled={isLocked}
              className="relative z-10 flex flex-col items-center gap-1 group"
              title={isLocked ? `Complete Phase ${phase.id - 1} first` : phase.label}
            >
              {/* Circle */}
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all border-2
                ${isCompleted
                  ? 'bg-eu-success border-eu-success text-white'
                  : isCurrent
                    ? 'bg-eu-accent border-eu-accent text-white phase-current'
                    : isLocked
                      ? 'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed'
                      : 'bg-white border-eu-border text-eu-muted hover:border-eu-accent hover:text-eu-accent'
                }
              `}>
                {isCompleted ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : isLocked && phase.id === 7 ? (
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                ) : (
                  phase.id
                )}
              </div>

              {/* Label */}
              <span className={`
                text-[10px] font-medium leading-tight text-center max-w-[60px] hidden md:block
                ${isCurrent ? 'text-eu-accent font-semibold' : isCompleted ? 'text-eu-success' : isLocked ? 'text-gray-400' : 'text-eu-muted'}
              `}>
                {phase.label}
              </span>
              <span className={`
                text-[10px] font-medium md:hidden
                ${isCurrent ? 'text-eu-accent font-semibold' : isCompleted ? 'text-eu-success' : isLocked ? 'text-gray-400' : 'text-eu-muted'}
              `}>
                {phase.short}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
