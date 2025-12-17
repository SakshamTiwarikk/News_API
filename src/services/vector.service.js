import { qdrantClient, COLLECTION_NAME } from "../config/vectorDb.js";

export const initVectorCollection = async () => {
  const collections = await qdrantClient.getCollections();

  const exists = collections.collections.some(
    (c) => c.name === COLLECTION_NAME
  );

  if (!exists) {
    await qdrantClient.createCollection(COLLECTION_NAME, {
        vectors: {
            size: 768, // 👈 CHANGE HERE
            distance: "Cosine"
        }
    });


    console.log("📦 Qdrant collection created");
  }
};
