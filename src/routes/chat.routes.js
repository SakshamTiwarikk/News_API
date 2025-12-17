import { Router } from "express";
import { chatWithNews } from "../controllers/chat.controller.js";

const router = Router();

router.post("/", chatWithNews);

export default router;
