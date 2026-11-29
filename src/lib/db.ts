import { Pool } from 'pg';

// Support both DATABASE_URL and discrete variables
const connectionString = process.env.DATABASE_URL || 
  `postgresql://${process.env.POSTGRES_USER || 'kusuma_user'}:${process.env.POSTGRES_PASSWORD || 'kusuma_secure_pass123'}@${process.env.POSTGRES_HOST || 'localhost'}:${process.env.POSTGRES_PORT || '5432'}/${process.env.POSTGRES_DB || 'kusuma_law_db'}`;

// Create pool singleton
let pool: Pool | null = null;
let isInitialized = false;

export function getPool(): Pool | null {
  if (typeof window !== 'undefined') return null;

  if (!pool) {
    try {
      pool = new Pool({
        connectionString,
        ssl: process.env.POSTGRES_SSL === 'true' ? { rejectUnauthorized: false } : false,
        connectionTimeoutMillis: 4000,
        idleTimeoutMillis: 10000,
        max: 10,
      });

      pool.on('error', (err) => {
        console.warn('PostgreSQL Pool background error:', err.message);
      });
    } catch (err) {
      console.warn('Failed to initialize PG pool:', err);
      return null;
    }
  }

  return pool;
}

// In-memory fallback store if database is initializing or temporarily unreachable
const memoryStore = {
  consultations: new Map<string, any>(),
  messages: new Map<string, any[]>(),
  appointments: [] as any[],
};

export async function query(text: string, params?: any[]) {
  const p = getPool();
  if (!p) {
    throw new Error('Database pool not available');
  }
  return p.query(text, params);
}

export async function initDatabaseSchema() {
  if (isInitialized) return true;
  const p = getPool();
  if (!p) return false;

  try {
    const client = await p.connect();
    try {
      await client.query(`
        CREATE TABLE IF NOT EXISTS consultations (
          id VARCHAR(64) PRIMARY KEY,
          session_id VARCHAR(128) UNIQUE NOT NULL,
          client_name VARCHAR(255),
          client_phone VARCHAR(50),
          client_email VARCHAR(255),
          topic VARCHAR(255),
          summary TEXT,
          messages_count INTEGER DEFAULT 0,
          status VARCHAR(50) DEFAULT 'active',
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS chat_messages (
          id SERIAL PRIMARY KEY,
          session_id VARCHAR(128) NOT NULL,
          role VARCHAR(32) NOT NULL,
          content TEXT NOT NULL,
          legal_references TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS advocate_appointments (
          id SERIAL PRIMARY KEY,
          full_name VARCHAR(255) NOT NULL,
          phone_number VARCHAR(50) NOT NULL,
          email VARCHAR(255),
          legal_area VARCHAR(100) NOT NULL,
          case_description TEXT NOT NULL,
          preferred_date VARCHAR(100),
          preferred_method VARCHAR(50) DEFAULT 'office_meeting',
          session_id VARCHAR(128),
          status VARCHAR(50) DEFAULT 'pending',
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );

        ALTER TABLE consultations ADD COLUMN IF NOT EXISTS intake JSONB;

        CREATE INDEX IF NOT EXISTS idx_chat_messages_session ON chat_messages(session_id);
        CREATE INDEX IF NOT EXISTS idx_consultations_session ON consultations(session_id);
      `);
      isInitialized = true;
      return true;
    } finally {
      client.release();
    }
  } catch (err: any) {
    console.warn('Notice: Could not connect to PostgreSQL directly (using resilient fallback store):', err?.message);
    return false;
  }
}

export { memoryStore };
