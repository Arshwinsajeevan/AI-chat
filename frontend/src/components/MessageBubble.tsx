interface Props {
    sender: "user" | "ai";
    text: string;
  }
  
  export default function MessageBubble({ sender, text }: Props) {
    return (
      <div className={`message ${sender}`}>
        <div className="bubble">{text}</div>
      </div>
    );
  }
  