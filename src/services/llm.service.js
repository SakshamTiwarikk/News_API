import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const llmModel = genAI.getGenerativeModel({
  model: "models/gemini-2.5-flash"   // ✅ FREE + AVAILABLE
});

export async function generateLLMResponse(prompt) {
  const result = await llmModel.generateContent(prompt);
  return result.response.text();
}
