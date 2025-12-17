import { pgPool } from "../config/postgres.js";

export const logInteraction = async ({
  sessionId,
  userQuery,
  llmResponse,
  responseTimeMs
}) => {
  const query = `
    INSERT INTO interactions 
    (session_id, user_query, llm_response, response_time_ms)
    VALUES ($1, $2, $3, $4)
  `;

  await pgPool.query(query, [
    sessionId,
    userQuery,
    llmResponse,
    responseTimeMs
  ]);
};

export const getSessionHistory = async (sessionId) => {
  const { rows } = await pgPool.query(
    `
    SELECT user_query, llm_response, response_time_ms, created_at
    FROM interactions
    WHERE session_id = $1
    ORDER BY created_at ASC
    `,
    [sessionId]
  );

  return rows;
};

export const clearSessionHistory = async (sessionId) => {
  await pgPool.query(
    `DELETE FROM interactions WHERE session_id = $1`,
    [sessionId]
  );
};
