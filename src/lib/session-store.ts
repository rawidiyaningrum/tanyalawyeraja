import { randomUUID } from 'crypto';
import { initDatabaseSchema, query, memoryStore } from './db';
import { MAX_FREE_TURNS } from './constants';
import type { ChatMessage, IntakeProfile, SessionState } from './types';

let initPromise: Promise<boolean> | null = null;

async function isDbReady(): Promise<boolean> {
  if (!initPromise) {
    initPromise = initDatabaseSchema();
  }
  try {
    return await initPromise;
  } catch {
    return false;
  }
}

export function newSessionId(): string {
  return randomUUID();
}

interface EnsureResult {
  sessionId: string;
  created: boolean;
}

export async function ensureSession(sessionId: string): Promise<EnsureResult> {
  const ready = await isDbReady();

  if (ready) {
    try {
      const result = await query(
        'INSERT INTO consultations (id, session_id) VALUES ($1, $2) ON CONFLICT (session_id) DO NOTHING RETURNING session_id',
        [randomUUID(), sessionId]
      );
      return { sessionId, created: (result.rowCount ?? 0) > 0 };
    } catch (error) {
      console.warn('ensureSession DB error, using memory store:', (error as Error).message);
    }
  }

  if (!memoryStore.consultations.has(sessionId)) {
    memoryStore.consultations.set(sessionId, {
      id: randomUUID(),
      session_id: sessionId,
      messages_count: 0,
      status: 'active',
      intake: null,
      summary: '',
      created_at: new Date().toISOString(),
    });
    memoryStore.messages.set(sessionId, []);
    return { sessionId, created: true };
  }

  return { sessionId, created: false };
}

export async function getMessages(sessionId: string): Promise<ChatMessage[]> {
  const ready = await isDbReady();

  if (ready) {
    try {
      const result = await query(
        'SELECT role, content, legal_references, created_at FROM chat_messages WHERE session_id = $1 ORDER BY id ASC',
        [sessionId]
      );
      return result.rows.map((row) => {
        let references = undefined;
        if (row.legal_references) {
          try {
            references = JSON.parse(row.legal_references);
          } catch {
            references = undefined;
          }
        }
        return {
          role: row.role,
          content: row.content,
          references,
          createdAt: row.created_at,
        };
      });
    } catch (error) {
      console.warn('getMessages DB error:', (error as Error).message);
    }
  }

  return (memoryStore.messages.get(sessionId) || []).map((message) => ({ ...message }));
}

export async function countUserTurns(sessionId: string): Promise<number> {
  const ready = await isDbReady();

  if (ready) {
    try {
      const result = await query(
        "SELECT COUNT(*)::int AS count FROM chat_messages WHERE session_id = $1 AND role = 'user'",
        [sessionId]
      );
      return result.rows[0]?.count ?? 0;
    } catch (error) {
      console.warn('countUserTurns DB error:', (error as Error).message);
    }
  }

  return (memoryStore.messages.get(sessionId) || []).filter((message) => message.role === 'user').length;
}

export async function appendMessage(
  sessionId: string,
  role: 'user' | 'assistant',
  content: string,
  references?: unknown
): Promise<void> {
  const ready = await isDbReady();

  if (ready) {
    try {
      await query(
        'INSERT INTO chat_messages (session_id, role, content, legal_references) VALUES ($1, $2, $3, $4)',
        [sessionId, role, content, references ? JSON.stringify(references) : null]
      );
      await query(
        'UPDATE consultations SET messages_count = messages_count + 1, updated_at = CURRENT_TIMESTAMP WHERE session_id = $1',
        [sessionId]
      );
      return;
    } catch (error) {
      console.warn('appendMessage DB error:', (error as Error).message);
    }
  }

  const messages = memoryStore.messages.get(sessionId) || [];
  messages.push({
    role,
    content,
    references,
    createdAt: new Date().toISOString(),
  });
  memoryStore.messages.set(sessionId, messages);

  const consultation = memoryStore.consultations.get(sessionId);
  if (consultation) {
    consultation.messages_count = (consultation.messages_count || 0) + 1;
    consultation.updated_at = new Date().toISOString();
  }
}

export async function saveIntake(
  sessionId: string,
  intake: IntakeProfile,
  summary: string,
  limitReached: boolean
): Promise<void> {
  const ready = await isDbReady();

  if (ready) {
    try {
      await query(
        `UPDATE consultations
         SET topic = $2, intake = $3, summary = $4, status = $5, updated_at = CURRENT_TIMESTAMP
         WHERE session_id = $1`,
        [sessionId, intake.legalArea, JSON.stringify(intake), summary, limitReached ? 'limit_reached' : 'active']
      );
      return;
    } catch (error) {
      console.warn('saveIntake DB error:', (error as Error).message);
    }
  }

  const consultation = memoryStore.consultations.get(sessionId);
  if (consultation) {
    consultation.topic = intake.legalArea;
    consultation.intake = intake;
    consultation.summary = summary;
    consultation.status = limitReached ? 'limit_reached' : 'active';
    consultation.updated_at = new Date().toISOString();
  }
}

export async function getSessionState(sessionId: string): Promise<SessionState> {
  const turnsUsed = await countUserTurns(sessionId);
  const ready = await isDbReady();

  let intake: IntakeProfile | null = null;
  let summary = '';

  if (ready) {
    try {
      const result = await query('SELECT intake, summary FROM consultations WHERE session_id = $1', [sessionId]);
      const row = result.rows[0];
      if (row?.intake) {
        intake = typeof row.intake === 'string' ? JSON.parse(row.intake) : row.intake;
      }
      summary = row?.summary || '';
    } catch (error) {
      console.warn('getSessionState DB error:', (error as Error).message);
    }
  }

  if (!intake) {
    const consultation = memoryStore.consultations.get(sessionId);
    intake = consultation?.intake || null;
    summary = summary || consultation?.summary || '';
  }

  return {
    sessionId,
    turnsUsed,
    maxTurns: MAX_FREE_TURNS,
    limitReached: turnsUsed >= MAX_FREE_TURNS,
    summary,
    intake,
  };
}

export interface AppointmentRecord {
  fullName: string;
  phoneNumber: string;
  email?: string;
  legalArea: string;
  caseDescription: string;
  preferredDate?: string;
  preferredMethod: string;
  sessionId?: string;
}

export async function createAppointment(input: AppointmentRecord): Promise<number | string> {
  const ready = await isDbReady();

  if (ready) {
    try {
      const result = await query(
        `INSERT INTO advocate_appointments
          (full_name, phone_number, email, legal_area, case_description, preferred_date, preferred_method, session_id)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING id`,
        [
          input.fullName,
          input.phoneNumber,
          input.email || null,
          input.legalArea,
          input.caseDescription,
          input.preferredDate || null,
          input.preferredMethod,
          input.sessionId || null,
        ]
      );
      return result.rows[0]?.id ?? 'saved';
    } catch (error) {
      console.warn('createAppointment DB error:', (error as Error).message);
    }
  }

  memoryStore.appointments.push({ ...input, created_at: new Date().toISOString() });
  return 'queued';
}
