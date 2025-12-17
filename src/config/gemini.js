import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "./env.js";

const genAI = new GoogleGenerativeAI(env.geminiApiKey);

// ✅ VALID, FREE, AVAILABLE model
export const geminiModel = genAI.getGenerativeModel({
  model: "models/gemini-2.5-flash"
});
