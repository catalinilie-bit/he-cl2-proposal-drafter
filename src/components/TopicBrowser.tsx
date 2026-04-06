'use client';

import { useState } from 'react';
import { allTopics } from '@/data/calls-database';
import { CallTopic } from '@/types';

interface TopicBrowserProps {
  onSelectTopic: (topic: CallTopic) => void;
  selectedTopicId?: string;
}

export default function TopicBrowser({ onSelectTopic, selectedTopicId }: TopicBrowserProps) {
  const [filterDestination, setFilterDestination] = useState<string>('ALL');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [filterCall, setFilterCall] = useState<string>('ALL');
  const [searchText, setSearchText] = useState('');

  const filtered = allTopics.filter(t => {
    if (filterDestination !== 'ALL' && t.destination !== filterDestination) return false;
    if (filterType !== 'ALL' && t.type !== filterType) return false;
    if (filterCall !== 'ALL' && t.callId !== filterCall) return false;
    if (searchText && !t.title.toLowerCase().includes(searchText.toLowerCase()) && !t.topicId.toLowerCase().includes(searchText.toLowerCase())) return false;
    return true;
  });

  const typeColor: Record<string, string> = {
    RIA: 'bg-blue-100 text-blue-800',
    IA: 'bg-green-100 text-green-800',
    CSA: 'bg-purple-100 text-purple-800',
    COFUND: 'bg-orange-100 text-orange-800',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 space-y-3">
        <h3 className="font-semibold text-gray-900">Browse All Topics ({filtered.length})</h3>
        <input
          type="text"
          placeholder="Search by title or topic ID..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex flex-wrap gap-2">
          <select value={filterDestination} onChange={(e) => setFilterDestination(e.target.value)} className="px-2 py-1 border border-gray-300 rounded text-xs">
            <option value="ALL">All Destinations</option>
            <option value="DEMOCRACY">Democracy & Governance</option>
            <option value="HERITAGE">Cultural Heritage & CCIs</option>
            <option value="TRANSFO">Social & Economic Transformations</option>
          </select>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="px-2 py-1 border border-gray-300 rounded text-xs">
            <option value="ALL">All Types</option>
            <option value="RIA">RIA</option>
            <option value="IA">IA</option>
            <option value="CSA">CSA</option>
          </select>
          <select value={filterCall} onChange={(e) => setFilterCall(e.target.value)} className="px-2 py-1 border border-gray-300 rounded text-xs">
            <option value="ALL">All Calls</option>
            <option value="HORIZON-CL2-2026-01">CL2-2026-01</option>
            <option value="HORIZON-CL2-2026-02">CL2-2026-02</option>
            <option value="HORIZON-CL2-2027-01">CL2-2027-01</option>
            <option value="HORIZON-CL2-2027-02-TWO-STAGE">CL2-2027-02 (Two-stage)</option>
          </select>
        </div>
      </div>
      <div className="max-h-[500px] overflow-y-auto divide-y divide-gray-100">
        {filtered.map((topic) => (
          <button
            key={topic.topicId}
            onClick={() => onSelectTopic(topic)}
            className={`w-full text-left p-3 hover:bg-blue-50 transition-colors ${selectedTopicId === topic.topicId ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}
          >
            <div className="flex items-start gap-2">
              <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${typeColor[topic.type] || 'bg-gray-100'}`}>
                {topic.type}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-mono">{topic.topicId}</p>
                <p className="text-sm font-medium text-gray-900 leading-tight">{topic.title}</p>
                <div className="flex gap-3 mt-1 text-xs text-gray-500">
                  <span>EUR {topic.budgetM}M</span>
                  <span>{topic.expectedPerProject}M/project</span>
                  <span>{topic.deadline}</span>
                  {topic.twoStage && <span className="text-orange-600 font-medium">Two-stage</span>}
                </div>
              </div>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="p-6 text-center text-gray-500 text-sm">No topics match your filters.</div>
        )}
      </div>
    </div>
  );
}
