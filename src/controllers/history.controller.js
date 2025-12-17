import {
  getSessionHistory,
  clearSessionHistory
} from "../services/logging.service.js";

import { clearSessionMemory } from "../services/redis.service.js";

export const fetchSessionHistory = async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        error: { message: "sessionId is required" }
      });
    }

    const history = await getSessionHistory(sessionId);

    res.json({
      success: true,
      sessionId,
      history
    });
  } catch (err) {
    next(err);
  }
};

export const deleteSessionHistoryController = async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        error: { message: "sessionId is required" }
      });
    }

    // Clear SQL logs
    await clearSessionHistory(sessionId);

    // Clear Redis memory
    await clearSessionMemory(sessionId);

    res.json({
      success: true,
      message: "Session history cleared (SQL + Redis)"
    });
  } catch (err) {
    next(err);
  }
};
