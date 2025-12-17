import { pgPool } from "../config/postgres.js";

export const createInteractionsTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS interactions (
      id SERIAL PRIMARY KEY,
      session_id TEXT NOT NULL,
      user_query TEXT NOT NULL,
      llm_response TEXT NOT NULL,
      response_time_ms INTEGER,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pgPool.query(query);
};
