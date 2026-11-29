export type ChatRole = 'user' | 'assistant';

export interface LegalReference {
  title: string;
  article: string;
  note: string;
  source: string;
  url: string;
}

export interface ChatMessage {
  id?: string;
  role: ChatRole;
  content: string;
  references?: LegalReference[];
  createdAt?: string;
}

export interface IntakeProfile {
  legalArea: string;
  urgency: 'rendah' | 'sedang' | 'tinggi';
  facts: string[];
  question: string;
}

export interface AssistantPayload {
  content: string;
  references: LegalReference[];
  intake: IntakeProfile;
  followUpQuestions: string[];
}

export interface SessionState {
  sessionId: string;
  turnsUsed: number;
  maxTurns: number;
  limitReached: boolean;
  summary: string;
  intake: IntakeProfile | null;
}

export interface AppointmentInput {
  fullName: string;
  phoneNumber: string;
  email?: string;
  legalArea: string;
  caseDescription: string;
  preferredDate?: string;
  preferredMethod: string;
  sessionId?: string;
}
