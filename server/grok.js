import Groq from "groq-sdk";
import "dotenv/config";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateAffirmation(description, previous = []) {
  const response = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    temperature: 0.85,
    max_tokens: 120,
    messages: [
      {
        role: "system",
        content: `You are a compassionate affirmation writer.
Generate ONE unique motivational message.

Rules:
- Personal and human-like
- Simple language
- Human touch
- Positive and uplifting
- Specific to the user's description
- Engaging and relatable
- Creative and original
- Do not repeat phrases or ideas
- Avoid clichés
- No religious or medical advice
- 3–5 sentences`,
      },
      {
        role: "user",
        content: `User description:
"${description}"
Previous messages:
${previous.map((m, i) => `${i + 1}. ${m}`).join("\n")}
Generate a NEW, different affirmation.`,
      },
    ],
  });
  return response.choices[0].message.content.trim();
}
