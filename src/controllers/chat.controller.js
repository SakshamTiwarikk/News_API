import { retrieveRelevantDocs } from "../services/retrieval.service.js";
import { generateLLMResponse } from "../services/llm.service.js";
import {
  getSessionMemory,
  appendToSessionMemory
} from "../services/redis.service.js";
import { logInteraction } from "../services/logging.service.js";
import { buildPrompt } from "../utils/promptBuilder.js";

export const chatWithNews = async (req, res, next) => {
  const startTime = Date.now();

  try {
    const { sessionId, query } = req.body;

    if (!sessionId || !query) {
      return res.status(400).json({
        success: false,
        error: {
          message: "sessionId and query are required"
        }
      });
    }

    // 1️⃣ Load conversation history
    const sessionMemory = await getSessionMemory(sessionId);

    // 2️⃣ Retrieve relevant documents
    const docs = await retrieveRelevantDocs(query);

    if (!docs.length) {
      return res.json({
        success: true,
        answer: "I don't have enough information to answer this question."
      });
    }

    // 3️⃣ Build STRICT grounded prompt
    const prompt = buildPrompt({
      contextDocs: docs,
      conversationHistory: sessionMemory,
      userQuery: query,
      strict: true // 🔥 enforce grounding
    });

    // 4️⃣ Generate LLM response
    const llmResponse = await generateLLMResponse(prompt);

    // 5️⃣ Update session memory
    await appendToSessionMemory(sessionId, {
      role: "user",
      content: query
    });

    await appendToSessionMemory(sessionId, {
      role: "assistant",
      content: llmResponse
    });

    // 6️⃣ Log interaction
    const responseTimeMs = Date.now() - startTime;

    await logInteraction({
      sessionId,
      userQuery: query,
      llmResponse,
      responseTimeMs
    });

    res.json({
      success: true,
      answer: llmResponse
    });
  } catch (err) {
    next(err);
  }
};
