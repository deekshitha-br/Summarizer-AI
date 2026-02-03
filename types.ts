
export interface Summary {
  title: string;
  keyTakeaways: string[];
  detailedSummary: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface VideoData {
  url: string;
  id: string;
  transcript: string;
  summary?: Summary;
}

export enum AppStatus {
  IDLE = 'idle',
  FETCHING_TRANSCRIPT = 'fetching_transcript',
  SUMMARIZING = 'summarizing',
  READY = 'ready',
  ERROR = 'error'
}
