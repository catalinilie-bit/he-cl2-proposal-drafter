'use client';

import { useState } from 'react';
import { allTopics } from '@/data/calls-database';
import { CallTopic, Destination } from '@/types';

interface TopicBrowserProps {
  onSelectTopic: (topic: CallTopic) => void;
}

const destinationLabels: Record<Destination, string> = {
  DEMOCRACY: 'Democracy & Governance',
  HERITAGE: 'Cultural Heritage & CCIs',
  TRANSFO: 'Social & Economic Transformations',
};

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  RIA: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  IA: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  CSA: { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200' },
  COFUND: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
};

type TypeFilter = 'ALL' | 'RIA' | 'IA' | 'CSA';

export default function TopicBrowser({ onSelectTopic }: TopicBrowserProps) {
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('ALL');
  const [expandedDest, setExpandedDest] = useState<Set<string>>(new Set(['DEMOCRACY', 'HERITAGE', 'TRANSFO']));

  const filtered = allTopics.filter(t => {
    if (t.type === 'COFUND') return false;
    if (typeFilter !== 'ALL' && t.type !== typeFilter) return false;
    if (searchText && !t.title.toLowerCase().includes(searchText.toLowerCase()) && !t.topicId.toLowerCase().includes(searchText.toLowerCase())) return false;
    return true;
  });

  const toggleDest = (dest: string) => {
    setExpandedDest(prev => {
      const next = new Set(prev);
      if (next.has(dest)) next.delete(dest);
      else next.add(dest);
      return next;
    });
  };

  const typeFilters: { id: TypeFilter; label: string; count: number }[] = [
    { id: 'ALL', label: 'All', count: allTopics.filter(t => t.type !== 'COFUND').length },
    { id: 'RIA', label: 'RIA', count: allTopics.filter(t => t.type === 'RIA').length },
    { id: 'IA', label: 'IA', count: allTopics.filter(t => t.type === 'IA').length },
    { id: 'CSA', label: 'CSA', count: allTopics.filter(t => t.type === 'CSA').length },
  ];

  const destinations: Destination[] = ['DEMOCRACY', 'HERITAGE', 'TRANSFO'];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-eu-border space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">Call Topics</h3>
          <span className="text-xs text-eu-muted">{filtered.length} topics</span>
        </div>

        {/* Search */}
        <div className="relative">
          <svg className="w-4 h-4 absolute left-2.5 top-2 text-eu-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search topics..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 border border-eu-border rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-eu-accent bg-eu-lighter"
          />
        </div>

        {/* Type pill filters */}
        <div className="flex gap-1">
          {typeFilters.map(f => (
            <button
              key={f.id}
              onClick={() => setTypeFilter(f.id)}
              className={`px-2 py-1 rounded-full text-[11px] font-medium transition-colors ${
                typeFilter === f.id
                  ? 'bg-eu-blue text-white'
                  : 'bg-eu-light text-eu-muted hover:bg-eu-border'
              }`}
            >
              {f.label} <span className="opacity-70">({f.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Topics grouped by destination */}
      <div className="flex-1 overflow-y-auto">
        {destinations.map(dest => {
          const destTopics = filtered.filter(t => t.destination === dest);
          if (destTopics.length === 0) return null;
          const isExpanded = expandedDest.has(dest);

          return (
            <div key={dest}>
              {/* Destination header */}
              <button
                onClick={() => toggleDest(dest)}
                className="w-full flex items-center justify-between px-3 py-2 bg-eu-light border-b border-eu-border hover:bg-eu-border/50 transition-colors sticky top-0 z-10"
              >
                <span className="text-xs font-bold text-eu-navy">{destinationLabels[dest]}</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-eu-muted bg-white rounded-full px-1.5 py-0.5">{destTopics.length}</span>
                  <svg className={`w-3.5 h-3.5 text-eu-muted transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Topics list */}
              {isExpanded && (
                <div className="divide-y divide-gray-100">
                  {destTopics.map(topic => {
                    const tc = typeColors[topic.type] || typeColors.RIA;
                    return (
                      <button
                        key={topic.topicId}
                        onClick={() => onSelectTopic(topic)}
                        className="w-full text-left px-3 py-2.5 hover:bg-eu-light/50 transition-colors"
                      >
                        <div className="flex items-start gap-2">
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold border shrink-0 mt-0.5 ${tc.bg} ${tc.text} ${tc.border}`}>
                            {topic.type}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[11px] text-eu-muted font-mono leading-none mb-0.5">{topic.topicId.replace('HORIZON-CL2-', '')}</p>
                            <p className="text-xs font-medium text-gray-900 leading-tight">{topic.title}</p>
                            <div className="flex gap-2 mt-1 text-[10px] text-eu-muted">
                              <span>{topic.expectedPerProject}M/proj</span>
                              <span className="text-eu-border">|</span>
                              <span>{topic.deadline}</span>
                              {topic.twoStage && <span className="text-eu-warning font-semibold">2-stage</span>}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
