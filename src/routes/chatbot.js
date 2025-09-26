import express from "express";
import { chatWithDeepSeek } from "../services/deepseek.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Message required" });

  const reply = await chatWithDeepSeek(message);
  res.json({ reply });
});

export default router;
