import { Router } from "express";
import { validateMessage } from "../utils/validate";
import {
  getOrCreateConversation,
  saveMessage,
  getConversationHistory
} from "../services/chat.service";
import { generateReply, LLMHistoryMessage } from "../services/llm.service";
import { ChatRequest, ChatResponse } from "../types/chat";

const router = Router();

/**
 * Send a new message
 */
router.post("/message", async (req, res) => {
  try {
    const { message, sessionId } = req.body as ChatRequest;

    // 1. Validate input
    const error = validateMessage(message);
    if (error) {
      return res.status(400).json({ error });
    }

    // 2. Get or create conversation
    const conversation = await getOrCreateConversation(sessionId);

    // 3. Save user message
    await saveMessage(conversation.id, "user", message);

    // 4. Load conversation history
    const dbHistory = await getConversationHistory(conversation.id);

    // 5. Normalize DB messages → LLM-safe format
    const history: LLMHistoryMessage[] = dbHistory.map((msg) => ({
      role: msg.sender === "user" ? "user" : "assistant",
      content: msg.text
    }));

    // 6. Generate AI reply
    const replyText = await generateReply(history, message);

    // 7. Save AI reply
    await saveMessage(conversation.id, "ai", replyText);

    const response: ChatResponse = {
      reply: replyText,
      sessionId: conversation.id
    };

    return res.json(response);
  } catch (err) {
    console.error("Chat route error:", err);
    return res.status(500).json({
      error: "Something went wrong. Please try again later."
    });
  }
});

/**
 * Fetch conversation history (for session persistence)
 */
router.get("/conversation/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const messages = await getConversationHistory(id);

    return res.json({
      messages: messages.map((m) => ({
        sender: m.sender,
        text: m.text
      }))
    });
  } catch (err) {
    console.error("Fetch conversation error:", err);
    return res.status(500).json({
      error: "Unable to load conversation history"
    });
  }
});

export default router;
