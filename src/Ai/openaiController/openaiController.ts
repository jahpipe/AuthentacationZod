// src/ai/openaiController.ts
import axios from "axios";
import { Request, Response } from "express";
import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const MessageSchema = z.object({
  message: z.string().min(1, "Message is required"),
});

export const askAI = async (req: Request, res: Response) => {
  if (!OPENAI_API_KEY) {
    return res.status(401).json({ error: "Missing OpenRouter API key" });
  }

  const parsed = MessageSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.format() });
  }

  const { message } = parsed.data;

  try {
    const response = await axios.post(
  "https://openrouter.ai/api/v1/chat/completions",
  {
    model: "deepseek-v2-chat",


    messages: [{ role: "user", content: message }],
  },
  {
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost:5000", // Required by OpenRouter TOS
      "X-Title": "BurgerBuddy AI", // Optional: dashboard display name
    },
  }
);


    const reply = response.data.choices[0].message.content;
    res.json({ reply });
  } catch (err: any) {
    console.error("OpenRouter Error:", err?.response?.data || err.message || err);
    res.status(500).json({ error: "Something went wrong with OpenRouter API" });
  }
};
