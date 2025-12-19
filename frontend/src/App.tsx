import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import { useChat } from "./hooks/useChat";
import "./styles.css";

export default function App() {
  const { messages, send, loading } = useChat();

  return (
    <div className="page">
      <div className="chat-card">
        <header className="chat-header">
          <h1>AI Support</h1>
          <p>Your smart assistant</p>
        </header>

        <ChatWindow messages={messages} loading={loading} />

        <ChatInput onSend={send} disabled={loading} />
      </div>
    </div>
  );
}
