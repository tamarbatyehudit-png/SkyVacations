import { Router, Request, Response } from "express";
import OpenAI from "openai";

const router = Router();

const client = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1",
});

function safeParseJson(text: string) {
  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
}

router.post("/recommend", async (req: Request, res: Response) => {
  const { userMessage, vacations } = req.body;

  try {
    const completion = await client.chat.completions.create({
      model: "nvidia/nemotron-3-ultra-550b-a55b",
      messages: [
        {
          role: "system",
          content:
            'Return ONLY valid JSON in this exact shape: {"recommendations":[{"id":1,"reason":"..."}]}. Do not add markdown, code fences, or extra text. Choose at most 3 vacations only from the provided list.',
        },
        {
          role: "user",
          content: `User request: ${userMessage}\n\nVacations: ${JSON.stringify(vacations)}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 700,
    });

    const raw = completion.choices[0]?.message?.content ?? "";
    console.log("AI RAW:", raw);

    const parsed = safeParseJson(raw);
    res.json(parsed);
  } catch (err) {
    console.error("AI error:", err);
    res.status(500).json({ error: "AI request failed" });
  }
});

export default router;