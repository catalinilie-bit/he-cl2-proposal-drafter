'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Phase, Message, CallTopic } from '@/types';
import PhaseNav from '@/components/PhaseNav';
import ChatPanel from '@/components/ChatPanel';
import TopicBrowser from '@/components/TopicBrowser';
import TopicDetail from '@/components/TopicDetail';
import SettingsModal from '@/components/SettingsModal';
import { useSessionPersistence } from '@/hooks/useSessionPersistence';

function genId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

const WELCOME_MSG = `# HE Cluster 2 Proposal Development Assistant

Welcome. I am your **Senior EU Grant Consultant** specialising in **Horizon Europe Cluster 2** — Culture, Creativity and Inclusive Society.

I will guide you through a structured **7-phase workflow** to develop a competitive proposal aligned with the **Work Programme 2026-2027**.

## What This Tool Covers
- **4 calls** with **54 topics** across 3 Destinations
- **Democracy & Governance** | **Cultural Heritage & CCIs** | **Social & Economic Transformations**
- All action types: **RIA**, **IA**, and **CSA**

## Workflow
The phases build on each other sequentially:

| Phase | Description |
|-------|------------|
| **1** | Describe your project idea — I match it to the best call topics |
| **2** | Review the full call description and requirements |
| **3** | In-depth requirements analysis adapted to your action type |
| **4** | Guided questionnaire to flesh out your proposal |
| **5** | Complete project concept document |
| **6** | Full proposal section drafting (Excellence, Impact, Quality) |
| **7** | Internal quality assessment (admin access required) |

## To Begin
**Describe your project idea** in detail — I will analyse it against all 54 call topics and recommend the best matches. Include:
1. Your **core research or innovation question**
2. The **sector(s)** involved
3. Your **type of organisation**

Alternatively, **browse the topics** in the sidebar and select one directly.`;

export default function Home() {
  const [currentPhase, setCurrentPhase] = useState<Phase>(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<CallTopic | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [isPhase7Unlocked, setIsPhase7Unlocked] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [completedPhases, setCompletedPhases] = useState<Set<number>>(new Set([0]));
  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const { hasExistingSession, saveSession, loadSession, clearSession, setHasExistingSession } = useSessionPersistence();
  const streamingMsgIdRef = useRef<string | null>(null);

  // Check API key and existing session on mount
  useEffect(() => {
    const key = localStorage.getItem('anthropic_api_key');
    setHasApiKey(!!key);
    if (!key) setShowSettings(true);
    if (hasExistingSession) setShowResumePrompt(true);
    else initFresh();
    setInitialized(true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Re-check API key when settings close
  useEffect(() => {
    if (initialized) {
      setHasApiKey(!!localStorage.getItem('anthropic_api_key'));
    }
  }, [showSettings, initialized]);

  // Auto-save session on changes
  useEffect(() => {
    if (initialized && messages.length > 0) {
      saveSession({ currentPhase, messages, selectedTopic, completedPhases, isPhase7Unlocked });
    }
  }, [currentPhase, messages, selectedTopic, completedPhases, isPhase7Unlocked, initialized, saveSession]);

  function initFresh() {
    setMessages([{
      id: genId(),
      role: 'assistant',
      content: WELCOME_MSG,
      timestamp: Date.now(),
    }]);
    setCompletedPhases(new Set([0]));
    setCurrentPhase(0);
    setSelectedTopic(null);
    setIsPhase7Unlocked(false);
  }

  function handleResumeSession() {
    const session = loadSession();
    if (session) {
      setCurrentPhase(session.currentPhase);
      setMessages(session.messages);
      setSelectedTopic(session.selectedTopic);
      setCompletedPhases(new Set(session.completedPhases));
      setIsPhase7Unlocked(session.isPhase7Unlocked);
    }
    setShowResumePrompt(false);
  }

  function handleNewSession() {
    clearSession();
    initFresh();
    setShowResumePrompt(false);
  }

  const addMessage = useCallback((role: Message['role'], content: string): string => {
    const id = genId();
    setMessages(prev => [...prev, { id, role, content, timestamp: Date.now() }]);
    return id;
  }, []);

  const updateMessage = useCallback((id: string, content: string) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, content } : m));
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    const apiKey = localStorage.getItem('anthropic_api_key');
    if (!apiKey) {
      setShowSettings(true);
      return;
    }

    // Phase 7 password check
    if (currentPhase === 7 && !isPhase7Unlocked) {
      addMessage('user', '********');
      if (content === 'Intellink2021!') {
        setIsPhase7Unlocked(true);
        addMessage('system', 'Admin assessment mode activated. This analysis is for internal consultant use only.');
        setCompletedPhases(prev => new Set([...prev, 7]));
      } else {
        addMessage('system', 'Access denied. This module is restricted to authorised consultants.');
      }
      return;
    }

    // Auto-advance from Phase 0 to Phase 1 on first user message
    if (currentPhase === 0) {
      setCurrentPhase(1);
      setCompletedPhases(prev => new Set([...prev, 0]));
    }

    const userMsgId = addMessage('user', content);
    setIsLoading(true);
    setIsStreaming(true);

    // Create placeholder for streaming response
    const assistantMsgId = genId();
    setMessages(prev => [...prev, { id: assistantMsgId, role: 'assistant', content: '', timestamp: Date.now() }]);
    streamingMsgIdRef.current = assistantMsgId;

    try {
      const allMsgs = [...messages, { id: userMsgId, role: 'user' as const, content, timestamp: Date.now() }];
      const chatMessages = allMsgs
        .filter(m => m.role !== 'system')
        .map(m => ({ role: m.role, content: m.content }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: chatMessages,
          phase: currentPhase === 0 ? 1 : currentPhase,
          selectedTopic,
          apiKey,
          stream: true,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        updateMessage(assistantMsgId, '');
        addMessage('system', `Error: ${err.error || 'Request failed'}`);
        setIsLoading(false);
        setIsStreaming(false);
        return;
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n').filter(l => l.startsWith('data: '));

          for (const line of lines) {
            const data = line.slice(6);
            if (data === '[DONE]') break;
            try {
              const parsed = JSON.parse(data);
              if (parsed.error) {
                addMessage('system', `Error: ${parsed.error}`);
              } else if (parsed.text) {
                fullText += parsed.text;
                updateMessage(assistantMsgId, fullText);
              }
            } catch {
              // skip malformed chunks
            }
          }
        }
      }

      // Auto-complete phase based on content
      if (currentPhase === 1 && selectedTopic) {
        setCompletedPhases(prev => new Set([...prev, 1]));
      }
    } catch (error) {
      updateMessage(assistantMsgId, '');
      addMessage('system', `Connection error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
      streamingMsgIdRef.current = null;
    }
  }, [messages, currentPhase, selectedTopic, isPhase7Unlocked, addMessage, updateMessage]);

  const handlePhaseChange = (phase: Phase) => {
    setCurrentPhase(phase);
    if (phase === 7 && !isPhase7Unlocked) {
      addMessage('system', 'Please enter the admin password to access the internal assessment module.');
    } else {
      addMessage('system', `Switched to Phase ${phase} — ${['Welcome', 'Idea & Matching', 'Call Description', 'Requirements', 'Questionnaire', 'Concept', 'Drafting', 'Assessment'][phase]}`);
    }
  };

  const handleSelectTopic = (topic: CallTopic) => {
    setSelectedTopic(topic);
    setCompletedPhases(prev => new Set([...prev, 1]));
    addMessage('system', `Selected: **${topic.topicId}** — ${topic.title} (${topic.type})`);
    if (currentPhase < 2) {
      setCurrentPhase(2);
    }
  };

  const placeholders: Record<Phase, string> = {
    0: 'Describe your project idea to get started...',
    1: 'Describe your project idea in detail (200-500 words)...',
    2: 'Ask about the call, or paste the Expected Outcomes & Scope from the Work Programme...',
    3: 'Discuss requirements, ask for clarification...',
    4: 'Answer the questionnaire items...',
    5: 'Review and request adjustments to the concept...',
    6: 'Request a specific section (Excellence, Impact, or Quality)...',
    7: isPhase7Unlocked ? 'Request assessment of specific sections...' : 'Enter admin password...',
  };

  if (!initialized) return null;

  // Resume session prompt
  if (showResumePrompt) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-eu-lighter">
        <div className="bg-white rounded-2xl shadow-xl border border-eu-border p-8 max-w-md mx-4 text-center">
          <div className="w-12 h-12 rounded-full bg-eu-light mx-auto mb-4 flex items-center justify-center">
            <svg className="w-6 h-6 text-eu-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-gray-900 mb-2">Resume Previous Session?</h2>
          <p className="text-sm text-eu-muted mb-6">You have an unfinished proposal session. Would you like to continue where you left off?</p>
          <div className="flex gap-3 justify-center">
            <button onClick={handleNewSession} className="px-5 py-2.5 text-sm text-eu-muted border border-eu-border rounded-xl hover:bg-eu-light transition-colors">
              Start Fresh
            </button>
            <button onClick={handleResumeSession} className="px-5 py-2.5 text-sm bg-eu-blue text-white rounded-xl hover:bg-eu-navy transition-colors font-semibold">
              Resume Session
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-eu-lighter">
      {/* Header */}
      <header className="bg-gradient-to-r from-eu-navy to-eu-blue text-white px-4 py-2.5 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          {/* EU emblem */}
          <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-eu-gold" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              {[0,30,60,90,120,150,180,210,240,270,300,330].map(angle => {
                const rad = (angle * Math.PI) / 180;
                const x = 12 + 8 * Math.cos(rad);
                const y = 12 + 8 * Math.sin(rad);
                return <circle key={angle} cx={x} cy={y} r="0.8" />;
              })}
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-bold leading-tight">HE Cluster 2 Proposal Drafter</h1>
            <p className="text-[10px] text-blue-200/80">Horizon Europe 2026-2027 | Culture, Creativity & Inclusive Society</p>
          </div>
        </div>

        {/* Selected topic indicator */}
        {selectedTopic && (
          <div className="hidden md:flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5 max-w-sm">
            <span className="text-[10px] font-bold bg-white/20 rounded px-1.5 py-0.5">{selectedTopic.type}</span>
            <span className="text-[11px] truncate">{selectedTopic.topicId.replace('HORIZON-CL2-', '')}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            onClick={handleNewSession}
            className="px-2.5 py-1.5 text-[11px] bg-white/10 rounded-lg hover:bg-white/20 transition-colors hidden sm:block"
          >
            New Session
          </button>
          <button
            onClick={() => { setShowSidebar(!showSidebar); setShowMobileSidebar(!showMobileSidebar); }}
            className="px-2.5 py-1.5 text-[11px] bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
          >
            {showSidebar ? 'Hide' : 'Topics'}
          </button>
          <button
            onClick={() => setShowSettings(true)}
            className={`px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${hasApiKey ? 'bg-white/10 hover:bg-white/20' : 'bg-eu-gold text-eu-navy font-bold animate-pulse'}`}
          >
            {hasApiKey ? 'Settings' : 'API Key'}
          </button>
        </div>
      </header>

      {/* Phase Navigation */}
      <PhaseNav
        currentPhase={currentPhase}
        onPhaseChange={handlePhaseChange}
        completedPhases={completedPhases}
        isPhase7Unlocked={isPhase7Unlocked}
      />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        {showSidebar && (
          <aside className="w-72 border-r border-eu-border bg-white overflow-hidden hidden lg:flex flex-col">
            {selectedTopic ? (
              <div className="overflow-y-auto">
                <TopicDetail topic={selectedTopic} onClear={() => setSelectedTopic(null)} />
              </div>
            ) : (
              <TopicBrowser onSelectTopic={handleSelectTopic} />
            )}
          </aside>
        )}

        {/* Mobile Sidebar Drawer */}
        <div className={`drawer-overlay lg:hidden ${showMobileSidebar ? 'open' : ''}`} onClick={() => setShowMobileSidebar(false)} />
        <div className={`drawer-panel lg:hidden ${showMobileSidebar ? 'open' : ''}`}>
          <div className="p-3 border-b border-eu-border flex items-center justify-between">
            <h3 className="text-sm font-bold">Topics</h3>
            <button onClick={() => setShowMobileSidebar(false)} className="p-1 hover:bg-eu-light rounded">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {selectedTopic ? (
            <TopicDetail topic={selectedTopic} onClear={() => setSelectedTopic(null)} />
          ) : (
            <TopicBrowser onSelectTopic={(t) => { handleSelectTopic(t); setShowMobileSidebar(false); }} />
          )}
        </div>

        {/* Chat */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <ChatPanel
            messages={messages}
            onSendMessage={sendMessage}
            isLoading={isLoading}
            isStreaming={isStreaming}
            placeholder={placeholders[currentPhase]}
            currentPhase={currentPhase}
          />
        </main>
      </div>

      {/* Settings Modal */}
      <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  );
}
