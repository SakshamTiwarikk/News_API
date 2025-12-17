import express from "express";
import {
  fetchSessionHistory,
  deleteSessionHistoryController
} from "../controllers/history.controller.js";

const router = express.Router();

router.get("/:sessionId", fetchSessionHistory);
router.delete("/:sessionId", deleteSessionHistoryController);

export default router;
