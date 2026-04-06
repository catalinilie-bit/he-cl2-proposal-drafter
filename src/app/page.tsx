'use client';

import { useState, useCallback, useEffect } from 'react';
import { Phase, Message, CallTopic } from '@/types';
import PhaseNav from '@/components/PhaseNav';
import ChatPanel from '@/components/ChatPanel';
import TopicBrowser from '@/components/TopicBrowser';
import TopicDetail from '@/components/TopicDetail';
import SettingsModal from '@/components/SettingsModal';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function Home() {
  const [currentPhase, setCurrentPhase] = useState<Phase>(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<CallTopic | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [isPhase7Unlocked, setIsPhase7Unlocked] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    const key = localStorage.getItem('anthropic_api_key');
    setHasApiKey(!!key);
    if (!key) setShowSettings(true);
  }, [showSettings]);

  // Auto-welcome on mount
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        id: generateId(),
        role: 'assistant',
        content: `# HE Cluster 2 Proposal Development Assistant

Welcome! I help you develop **Horizon Europe Cluster 2** (Culture, Creativity and Inclusive Society) proposals using the **Work Programme 2026-2027**.

## What I Cover
- **4 calls** with **54 topics** across 3 Destinations
- **Democracy & Governance** | **Cultural Heritage & CCIs** | **Social & Economic Transformations**

## 7-Phase Workflow
| Phase | What Happens |
|-------|-------------|
| **0** | Welcome & orientation (you are here) |
| **1** | Describe your idea & get matched to calls |
| **2** | View the full call description |
| **3** | In-depth requirements analysis |
| **4** | Guided requirements questionnaire |
| **5** | Project concept generation |
| **6** | Proposal section drafting |
| **7** | Admin-only internal assessment |

## Getting Started
You can either:
1. **Describe your project idea** and I'll match it to the best call topics (Phase 1)
2. **Browse topics** in the sidebar and select one directly
3. **Jump to any phase** using the navigation bar above

What would you like to do?`,
        timestamp: Date.now(),
      }]);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const sendMessage = useCallback(async (content: string) => {
    const apiKey = localStorage.getItem('anthropic_api_key');
    if (!apiKey) {
      setShowSettings(true);
      return;
    }

    // Check for Phase 7 password
    if (currentPhase === 7 && !isPhase7Unlocked) {
      if (content === 'Intellink2021!') {
        setIsPhase7Unlocked(true);
        setMessages(prev => [...prev,
          { id: generateId(), role: 'user', content: '********', timestamp: Date.now() },
          { id: generateId(), role: 'system', content: 'Admin assessment mode activated. This analysis is for internal consultant use only.', timestamp: Date.now() },
        ]);
        return;
      } else {
        setMessages(prev => [...prev,
          { id: generateId(), role: 'user', content: '********', timestamp: Date.now() },
          { id: generateId(), role: 'system', content: 'Access denied. This module is restricted to authorised consultants.', timestamp: Date.now() },
        ]);
        return;
      }
    }

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const chatMessages = [...messages, userMessage]
        .filter(m => m.role !== 'system')
        .map(m => ({ role: m.role, content: m.content }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: chatMessages,
          phase: currentPhase,
          selectedTopic,
          apiKey,
        }),
      });

      const data = await res.json();

      if (data.error) {
        setMessages(prev => [...prev, {
          id: generateId(),
          role: 'system',
          content: `Error: ${data.error}`,
          timestamp: Date.now(),
        }]);
      } else {
        setMessages(prev => [...prev, {
          id: generateId(),
          role: 'assistant',
          content: data.content,
          timestamp: Date.now(),
        }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        id: generateId(),
        role: 'system',
        content: `Connection error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: Date.now(),
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [messages, currentPhase, selectedTopic, isPhase7Unlocked]);

  const handlePhaseChange = (phase: Phase) => {
    setCurrentPhase(phase);
    if (phase === 7 && !isPhase7Unlocked) {
      setMessages(prev => [...prev, {
        id: generateId(),
        role: 'system',
        content: 'Please enter the admin password to access the internal assessment module.',
        timestamp: Date.now(),
      }]);
    } else {
      setMessages(prev => [...prev, {
        id: generateId(),
        role: 'system',
        content: `Switched to Phase ${phase}. You can now work on this phase.`,
        timestamp: Date.now(),
      }]);
    }
  };

  const handleSelectTopic = (topic: CallTopic) => {
    setSelectedTopic(topic);
    setMessages(prev => [...prev, {
      id: generateId(),
      role: 'system',
      content: `Selected topic: **${topic.topicId}** — ${topic.title} (${topic.type})`,
      timestamp: Date.now(),
    }]);
  };

  const phrasePlaceholders: Record<Phase, string> = {
    0: 'Tell me about your project idea, or ask me anything about HE Cluster 2...',
    1: 'Describe your project idea (200-500 words recommended)...',
    2: 'Ask questions about the call description...',
    3: 'Discuss requirements or ask for clarification...',
    4: 'Answer the questionnaire items...',
    5: 'Review the concept and request adjustments...',
    6: 'Request drafting of specific sections or provide feedback...',
    7: isPhase7Unlocked ? 'Request assessment of proposal sections...' : 'Enter admin password...',
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 to-blue-900 text-white px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-sm font-bold">
            EU
          </div>
          <div>
            <h1 className="text-base font-bold leading-tight">HE Cluster 2 Proposal Drafter</h1>
            <p className="text-xs text-blue-200">Horizon Europe 2026-2027 | Culture, Creativity & Inclusive Society</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="px-3 py-1.5 text-xs bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
          >
            {showSidebar ? 'Hide Topics' : 'Show Topics'}
          </button>
          <button
            onClick={() => setShowSettings(true)}
            className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${hasApiKey ? 'bg-white/10 hover:bg-white/20' : 'bg-amber-500 hover:bg-amber-600 animate-pulse'}`}
          >
            {hasApiKey ? 'Settings' : 'Set API Key'}
          </button>
        </div>
      </header>

      {/* Phase Navigation */}
      <PhaseNav
        currentPhase={currentPhase}
        onPhaseChange={handlePhaseChange}
        isPhase7Unlocked={isPhase7Unlocked}
      />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        {showSidebar && (
          <aside className="w-80 border-r border-gray-200 bg-white overflow-y-auto p-3 hidden lg:block">
            {selectedTopic ? (
              <TopicDetail topic={selectedTopic} onClear={() => setSelectedTopic(null)} />
            ) : (
              <TopicBrowser onSelectTopic={handleSelectTopic} />
            )}
          </aside>
        )}

        {/* Chat */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <ChatPanel
            messages={messages}
            onSendMessage={sendMessage}
            isLoading={isLoading}
            placeholder={phrasePlaceholders[currentPhase]}
          />
        </main>
      </div>

      {/* Settings Modal */}
      <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  );
}
