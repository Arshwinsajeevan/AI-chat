import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import { useChat } from "./hooks/useChat";
import "./styles.css";

export default function App() {
  const { messages, send, loading, resetChat } = useChat();

  return (
    <div className="page">
      <div className="chat-card">
        <header className="chat-header">
          <div className="header-left">
            <h1>AI Support</h1>
            <p>Instant help for orders, shipping & returns</p>

            <div className="status">
              <span className="dot" />
              AI agent online
            </div>
          </div>

          <button className="new-chat-btn" onClick={resetChat}>
            New chat
          </button>
        </header>

        <ChatWindow messages={messages} loading={loading} />

        <ChatInput onSend={send} disabled={loading} />
      </div>
    </div>
  );
}
