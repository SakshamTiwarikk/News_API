import { QdrantClient } from "@qdrant/js-client-rest";

export const qdrantClient = new QdrantClient({
  url: "http://qdrant:6333"
});

export const COLLECTION_NAME = "news_articles";
