export type ActionType = 'RIA' | 'IA' | 'CSA' | 'COFUND';

export type Destination = 'DEMOCRACY' | 'HERITAGE' | 'TRANSFO';

export interface CallTopic {
  topicId: string;
  title: string;
  type: ActionType;
  budgetM: number;
  expectedPerProject: string;
  projects: number;
  callId: string;
  callName: string;
  destination: Destination;
  openingDate: string;
  deadline: string;
  twoStage: boolean;
}

export interface Call {
  callId: string;
  callName: string;
  openingDate: string;
  deadline: string;
  deadlineStage2?: string;
  totalBudgetM: number;
  twoStage: boolean;
  topics: CallTopic[];
}

export type Phase = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export interface ProjectState {
  currentPhase: Phase;
  selectedTopic: CallTopic | null;
  projectIdea: string;
  matchedTopics: CallTopic[];
  questionnaireAnswers: Record<string, string>;
  conceptDocument: string;
  draftSections: {
    excellence: string;
    impact: string;
    quality: string;
  };
}

export interface MatchResult {
  topic: CallTopic;
  confidence: 'High' | 'Medium' | 'Exploratory';
  reason: string;
}
