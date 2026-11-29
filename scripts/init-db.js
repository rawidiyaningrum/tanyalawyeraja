// scripts/init-db.js
const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL || 
  `postgresql://${process.env.POSTGRES_USER || 'kusuma_user'}:${process.env.POSTGRES_PASSWORD || 'kusuma_secure_pass123'}@${process.env.POSTGRES_HOST || 'localhost'}:${process.env.POSTGRES_PORT || '5432'}/${process.env.POSTGRES_DB || 'kusuma_law_db'}`;

async function main() {
  console.log('Connecting to PostgreSQL database at:', connectionString.replace(/:[^:@]+@/, ':****@'));
  const pool = new Pool({
    connectionString,
    connectionTimeoutMillis: 5000,
  });

  try {
    const client = await pool.connect();
    console.log('Connected successfully. Initializing schema for Kusuma Nusantara Law Office...');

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

    console.log('Schema initialization complete: tables `consultations`, `chat_messages`, `advocate_appointments` are ready.');
    client.release();
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('Error connecting to database:', err.message);
    await pool.end();
    process.exit(1);
  }
}

main();
