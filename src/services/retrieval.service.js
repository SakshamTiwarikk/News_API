import { qdrantClient, COLLECTION_NAME } from "../config/vectorDb.js";
import { generateEmbedding } from "./embedding.service.js";

export const retrieveRelevantDocs = async (query, topK = 5) => {
  const queryEmbedding = await generateEmbedding(query);

  const results = await qdrantClient.search(COLLECTION_NAME, {
    vector: queryEmbedding,
    limit: topK
  });

  return results.map((r) => r.payload);
};
