import { Router } from "express";

import ingestRoutes from "./ingest.routes.js";
import chatRoutes from "./chat.routes.js";
import historyRoutes from "./history.routes.js";

const router = Router();

router.use("/ingest", ingestRoutes);
router.use("/chat", chatRoutes);
router.use("/history", historyRoutes);

export default router;
