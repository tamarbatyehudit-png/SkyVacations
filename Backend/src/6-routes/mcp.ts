import express from "express";
import { askDatabase } from "../5-controllers/mcp";

const router = express.Router();

router.post("/ask", askDatabase);

export default router;