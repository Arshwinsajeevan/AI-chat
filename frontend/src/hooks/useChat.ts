import { useEffect, useState } from "react";
import { sendMessage } from "../api/chat";

export interface ChatMessage {
  sender: "user" | "ai";
  text: string;
}

const SESSION_KEY = "spur_chat_session";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionId, setSessionId] = useState<string | undefined>(() => {
    return localStorage.getItem(SESSION_KEY) || undefined;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (sessionId) {
      localStorage.setItem(SESSION_KEY, sessionId);
    }
  }, [sessionId]);

  const send = async (text: string) => {
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setLoading(true);

    try {
      const res = await sendMessage(text, sessionId);
      setSessionId(res.sessionId);
      setMessages((prev) => [...prev, { sender: "ai", text: res.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Something went wrong. Please try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return { messages, send, loading };
}
