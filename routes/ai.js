import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

router.post("/", async (req, res) => {
  try {
    const { question } = req.body;
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // light, fast, accurate
      messages: [
        { role: "system", content: "You are a professional health assistant. Provide concise, factual, and safe health advice. Avoid diagnosis or prescription." },
        { role: "user", content: question }
      ],
      max_tokens: 250
    });

    res.json({ answer: completion.choices[0].message.content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI service error" });
  }
});

export default router;


