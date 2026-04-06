'use client';

import { CallTopic } from '@/types';

interface TopicDetailProps {
  topic: CallTopic;
  onClear: () => void;
}

export default function TopicDetail({ topic, onClear }: TopicDetailProps) {
  const typeColor: Record<string, string> = {
    RIA: 'bg-blue-100 text-blue-800 border-blue-200',
    IA: 'bg-green-100 text-green-800 border-green-200',
    CSA: 'bg-purple-100 text-purple-800 border-purple-200',
    COFUND: 'bg-orange-100 text-orange-800 border-orange-200',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold border ${typeColor[topic.type]}`}>
              {topic.type}
            </span>
            {topic.twoStage && (
              <span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-orange-100 text-orange-800 border border-orange-200">
                Two-stage
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 font-mono">{topic.topicId}</p>
        </div>
        <button onClick={onClear} className="text-xs text-gray-500 hover:text-red-600 transition-colors">
          Change topic
        </button>
      </div>
      <h3 className="text-sm font-semibold text-gray-900 leading-tight mb-3">{topic.title}</h3>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-gray-50 rounded-lg p-2">
          <p className="text-gray-500">Total Budget</p>
          <p className="font-semibold text-gray-900">EUR {topic.budgetM}M</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-2">
          <p className="text-gray-500">Per Project</p>
          <p className="font-semibold text-gray-900">EUR {topic.expectedPerProject}M</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-2">
          <p className="text-gray-500">Deadline</p>
          <p className="font-semibold text-gray-900">{topic.deadline}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-2">
          <p className="text-gray-500">Expected Projects</p>
          <p className="font-semibold text-gray-900">{topic.projects}</p>
        </div>
      </div>
    </div>
  );
}
