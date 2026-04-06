'use client';

import { useState, useEffect, useCallback } from 'react';
import { Phase, Message, CallTopic } from '@/types';

interface SessionState {
  currentPhase: Phase;
  messages: Message[];
  selectedTopic: CallTopic | null;
  completedPhases: number[];
  isPhase7Unlocked: boolean;
  savedAt: number;
}

const SESSION_KEY = 'he-cl2-session';

export function useSessionPersistence() {
  const [hasExistingSession, setHasExistingSession] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as SessionState;
        // Only offer restore if session has meaningful content (beyond welcome)
        if (parsed.messages.length > 1 || parsed.currentPhase > 0) {
          setHasExistingSession(true);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const saveSession = useCallback((state: {
    currentPhase: Phase;
    messages: Message[];
    selectedTopic: CallTopic | null;
    completedPhases: Set<number>;
    isPhase7Unlocked: boolean;
  }) => {
    try {
      const session: SessionState = {
        currentPhase: state.currentPhase,
        messages: state.messages.slice(-100), // keep last 100 messages
        selectedTopic: state.selectedTopic,
        completedPhases: Array.from(state.completedPhases),
        isPhase7Unlocked: state.isPhase7Unlocked,
        savedAt: Date.now(),
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
      // localStorage full or unavailable
    }
  }, []);

  const loadSession = useCallback((): SessionState | null => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      if (stored) {
        return JSON.parse(stored) as SessionState;
      }
    } catch {
      // ignore
    }
    return null;
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setHasExistingSession(false);
  }, []);

  return { hasExistingSession, saveSession, loadSession, clearSession, setHasExistingSession };
}
