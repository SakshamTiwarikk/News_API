import { pgPool } from "../config/postgres.js";

export const fetchSessionHistory = async (sessionId) => {
  const { rows } = await pgPool.query(
    `
    SELECT user_query, llm_response, created_at
    FROM interactions
    WHERE session_id = $1
    ORDER BY created_at ASC
    `,
    [sessionId]
  );

  return rows;
};

export const deleteSessionHistory = async (sessionId) => {
  await pgPool.query(
    `DELETE FROM interactions WHERE session_id = $1`,
    [sessionId]
  );
};
