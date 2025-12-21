import Groq from "groq-sdk";
import { STORE_FAQ } from "../utils/constants";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export interface LLMHistoryMessage {
  role: "user" | "assistant";
  content: string;
}

export async function generateReply(
  history: LLMHistoryMessage[],
  userMessage: string
): Promise<string> {
  try {
    const messages = [
      {
        role: "system" as const,
        content: STORE_FAQ
      },
      ...history,
      {
        role: "user" as const,
        content: userMessage
      }
    ];

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages,
      max_tokens: 200,
      temperature: 0.3
    });

    return (
      completion.choices[0]?.message?.content ??
      "Sorry, I couldn't generate a response."
    );
  } catch (error) {
    console.error("LLM error:", error);
    return "Sorry, I'm having trouble responding right now. Please try again shortly.";
  }
}
