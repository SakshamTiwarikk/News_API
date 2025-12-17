import { Router } from "express";
import { ingestDocuments } from "../controllers/ingest.controller.js";

const router = Router();

router.post("/", ingestDocuments);

export default router;
