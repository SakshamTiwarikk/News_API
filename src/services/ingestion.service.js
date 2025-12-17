import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

import { chunkText } from "../utils/chunkText.js";
import { generateEmbedding } from "./embedding.service.js";
import { qdrantClient, COLLECTION_NAME } from "../config/vectorDb.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const ingestDocuments = async () => {
  const filePath = path.join(__dirname, "../data/news.json");
  const raw = await fs.readFile(filePath, "utf-8");
  const articles = JSON.parse(raw);

  for (const article of articles) {
    const chunks = chunkText(article.content);

    for (let i = 0; i < chunks.length; i++) {
      const embedding = await generateEmbedding(chunks[i]);

      await qdrantClient.upsert(COLLECTION_NAME, {
        points: [
            {
            id: uuidv4(),   // ✅ valid UUID
            vector: embedding,
            payload: {
                content: chunks[i],
                title: article.title,
                source: article.source
            }
            }
        ]
    });

    }
  }

  return { ingested: articles.length };
};
