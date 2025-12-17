import { redisClient } from "../config/redis.js";

const SESSION_TTL_SECONDS = 60 * 30; // 30 minutes

const getSessionKey = (sessionId) => `session:${sessionId}`;

export const getSessionMemory = async (sessionId) => {
  const data = await redisClient.get(getSessionKey(sessionId));
  return data ? JSON.parse(data) : [];
};

export const appendToSessionMemory = async (sessionId, message) => {
  const key = getSessionKey(sessionId);

  const history = await getSessionMemory(sessionId);
  history.push(message);

  await redisClient.set(
    key,
    JSON.stringify(history),
    "EX",
    SESSION_TTL_SECONDS
  );
};

export const clearSessionMemory = async (sessionId) => {
  await redisClient.del(getSessionKey(sessionId));
};
