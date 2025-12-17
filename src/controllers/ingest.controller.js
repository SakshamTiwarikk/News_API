import { ingestDocuments as ingestService } from "../services/ingestion.service.js";

export const ingestDocuments = async (req, res, next) => {
  try {
    const result = await ingestService();

    res.status(201).json({
      success: true,
      message: "Documents ingested successfully",
      data: result
    });
  } catch (err) {
    next(err);
  }
};
