'use client';

import { CallTopic } from '@/types';

interface TopicDetailProps {
  topic: CallTopic;
  onClear: () => void;
}

const destinationLabels: Record<string, string> = {
  DEMOCRACY: 'Democracy & Governance',
  HERITAGE: 'Cultural Heritage & CCIs',
  TRANSFO: 'Social & Economic Transformations',
};

const typeInfo: Record<string, { label: string; desc: string; color: string; funding: string }> = {
  RIA: { label: 'Research & Innovation Action', desc: 'New knowledge, feasibility, TRL 1-5', color: 'bg-blue-50 text-blue-800 border-blue-200', funding: '100%' },
  IA: { label: 'Innovation Action', desc: 'Pilots, deployment, market, TRL 5-8', color: 'bg-emerald-50 text-emerald-800 border-emerald-200', funding: '70%' },
  CSA: { label: 'Coordination & Support Action', desc: 'Networking, coordination, no research', color: 'bg-violet-50 text-violet-800 border-violet-200', funding: '100%' },
};

export default function TopicDetail({ topic, onClear }: TopicDetailProps) {
  const info = typeInfo[topic.type] || typeInfo.RIA;

  return (
    <div className="p-3 space-y-3">
      {/* Header with change button */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900">Selected Topic</h3>
        <button onClick={onClear} className="text-[11px] text-eu-accent hover:text-eu-blue font-medium transition-colors">
          Change
        </button>
      </div>

      {/* Type badge with explanation */}
      <div className={`rounded-lg border p-2.5 ${info.color}`}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold">{topic.type}</span>
          <span className="text-[10px]">— {info.label}</span>
        </div>
        <p className="text-[10px] opacity-80">{info.desc}</p>
        <p className="text-[10px] mt-1 font-medium">Funding rate: {info.funding}</p>
      </div>

      {/* Topic ID and title */}
      <div>
        <p className="text-[10px] text-eu-muted font-mono mb-0.5">{topic.topicId}</p>
        <h4 className="text-xs font-semibold text-gray-900 leading-tight">{topic.title}</h4>
      </div>

      {/* Destination */}
      <div className="bg-eu-light rounded-lg px-2.5 py-1.5">
        <p className="text-[10px] text-eu-muted uppercase tracking-wide mb-0.5">Destination</p>
        <p className="text-xs font-medium text-eu-navy">{destinationLabels[topic.destination] || topic.destination}</p>
      </div>

      {/* Key data grid */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-eu-lighter rounded-lg p-2 border border-eu-border">
          <p className="text-[10px] text-eu-muted">Total Budget</p>
          <p className="text-sm font-bold text-eu-navy">EUR {topic.budgetM}M</p>
        </div>
        <div className="bg-eu-lighter rounded-lg p-2 border border-eu-border">
          <p className="text-[10px] text-eu-muted">Per Project</p>
          <p className="text-sm font-bold text-eu-navy">EUR {topic.expectedPerProject}M</p>
        </div>
        <div className="bg-eu-lighter rounded-lg p-2 border border-eu-border">
          <p className="text-[10px] text-eu-muted">Expected Projects</p>
          <p className="text-sm font-bold text-eu-navy">{topic.projects}</p>
        </div>
        <div className="bg-eu-lighter rounded-lg p-2 border border-eu-border">
          <p className="text-[10px] text-eu-muted">Call</p>
          <p className="text-xs font-bold text-eu-navy">{topic.callId.replace('HORIZON-CL2-', '')}</p>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-eu-lighter rounded-lg p-2.5 border border-eu-border">
        <p className="text-[10px] text-eu-muted uppercase tracking-wide mb-1.5">Timeline</p>
        <div className="flex items-center gap-2 text-xs">
          <div className="flex flex-col items-center">
            <div className="w-2 h-2 rounded-full bg-eu-accent" />
            <div className="w-0.5 h-4 bg-eu-border" />
          </div>
          <div>
            <p className="text-eu-muted text-[10px]">Opens</p>
            <p className="font-medium">{topic.openingDate}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="flex flex-col items-center">
            <div className="w-2 h-2 rounded-full bg-eu-error" />
          </div>
          <div>
            <p className="text-eu-muted text-[10px]">{topic.twoStage ? 'Stage 1 Deadline' : 'Deadline'}</p>
            <p className="font-bold text-eu-error">{topic.deadline}</p>
          </div>
        </div>
        {topic.twoStage && (
          <div className="mt-2 px-2 py-1 bg-eu-warning/10 rounded text-[10px] text-eu-warning font-medium">
            Two-stage evaluation — Stage 1: Excellence + Impact only (threshold 4/5 each)
          </div>
        )}
      </div>
    </div>
  );
}
