import { useEffect, useState } from "react";
import { sendMessage, fetchConversation } from "../api/chat";

export interface ChatMessage {
  sender: "user" | "ai";
  text: string;
}

const SESSION_KEY = "spur_chat_session";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionId, setSessionId] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  /**
   * Load previous conversation on page load
   */
  useEffect(() => {
    const storedSessionId = localStorage.getItem(SESSION_KEY);

    if (storedSessionId) {
      setSessionId(storedSessionId);

      fetchConversation(storedSessionId)
        .then((data) => {
          setMessages(data.messages);
        })
        .catch(() => {
          // If session is invalid, clear it
          localStorage.removeItem(SESSION_KEY);
        });
    }
  }, []);

  /**
   * Send a new message
   */
  const send = async (text: string) => {
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setLoading(true);

    try {
      const res = await sendMessage(text, sessionId);

      setSessionId(res.sessionId);
      localStorage.setItem(SESSION_KEY, res.sessionId);

      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: res.reply }
      ]);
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

  /**
   * Start a fresh chat
   */
  const resetChat = () => {
    localStorage.removeItem(SESSION_KEY);
    setMessages([]);
    setSessionId(undefined);
  };

  return { messages, send, loading, resetChat };
}
