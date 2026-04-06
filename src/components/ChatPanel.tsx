'use client';

import { useState, useRef, useEffect } from 'react';
import { Message, Phase } from '@/types';
import ReactMarkdown from 'react-markdown';

const phaseLoadingText: Record<Phase, string> = {
  0: 'Preparing your workspace...',
  1: 'Analyzing your idea against 54 call topics...',
  2: 'Retrieving call description...',
  3: 'Conducting in-depth requirements analysis...',
  4: 'Preparing questionnaire items...',
  5: 'Generating project concept document...',
  6: 'Drafting proposal section...',
  7: 'Running internal assessment...',
};

interface ChatPanelProps {
  messages: Message[];
  onSendMessage: (content: string) => void;
  isLoading: boolean;
  isStreaming: boolean;
  placeholder?: string;
  currentPhase: Phase;
}

export default function ChatPanel({ messages, onSendMessage, isLoading, isStreaming, placeholder, currentPhase }: ChatPanelProps) {
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || isStreaming) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id}>
            {msg.role === 'system' ? (
              /* System messages as info bars */
              <div className="flex items-center gap-2 px-4 py-2 bg-eu-light border border-eu-border rounded-lg text-sm text-eu-muted">
                <svg className="w-4 h-4 shrink-0 text-eu-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{msg.content}</span>
              </div>
            ) : (
              <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] ${msg.role === 'user' ? '' : 'w-full max-w-[85%]'}`}>
                  {/* Sender label */}
                  <div className={`flex items-center gap-1.5 mb-1 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                    {msg.role === 'assistant' && (
                      <div className="w-5 h-5 rounded-full bg-eu-blue flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                    )}
                    <span className="text-[11px] font-medium text-eu-muted">
                      {msg.role === 'assistant' ? 'AI Consultant' : 'You'}
                    </span>
                  </div>

                  {/* Message bubble */}
                  <div className={`rounded-xl px-4 py-3 relative group ${
                    msg.role === 'user'
                      ? 'bg-eu-blue text-white'
                      : 'bg-white border border-eu-border shadow-sm border-l-4 border-l-eu-accent'
                  }`}>
                    {msg.role === 'assistant' ? (
                      <div className={`prose prose-sm max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-li:text-gray-700 prose-strong:text-gray-900 prose-a:text-eu-accent ${isStreaming && msg === messages[messages.length - 1] ? 'streaming-cursor' : ''}`}>
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    )}

                    {/* Copy button for assistant messages */}
                    {msg.role === 'assistant' && (
                      <button
                        onClick={() => copyToClipboard(msg.content, msg.id)}
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-gray-100"
                        title="Copy to clipboard"
                      >
                        {copiedId === msg.id ? (
                          <svg className="w-4 h-4 text-eu-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4 text-eu-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Loading/Streaming indicator */}
        {isLoading && !isStreaming && (
          <div className="flex justify-start">
            <div className="max-w-[85%] w-full">
              <div className="flex items-center gap-1.5 mb-1">
                <div className="w-5 h-5 rounded-full bg-eu-blue flex items-center justify-center">
                  <svg className="w-3 h-3 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                </div>
                <span className="text-[11px] font-medium text-eu-muted">AI Consultant</span>
              </div>
              <div className="bg-white border border-eu-border rounded-xl px-4 py-3 shadow-sm border-l-4 border-l-eu-accent">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-eu-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-eu-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-eu-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-sm text-eu-muted">{phaseLoadingText[currentPhase]}</span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="border-t border-eu-border bg-white px-4 py-3">
        <div className="text-[11px] text-eu-muted mb-1.5 font-medium uppercase tracking-wide">
          Phase {currentPhase} — {['Welcome', 'Idea & Matching', 'Call Description', 'Requirements', 'Questionnaire', 'Concept', 'Drafting', 'Assessment'][currentPhase]}
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2 items-end">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder || 'Type your message...'}
            rows={1}
            className="flex-1 resize-none rounded-xl border border-eu-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-eu-accent focus:border-transparent bg-eu-lighter"
            disabled={isLoading || isStreaming}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading || isStreaming}
            className="px-5 py-2.5 bg-eu-blue text-white rounded-xl text-sm font-semibold hover:bg-eu-navy disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
