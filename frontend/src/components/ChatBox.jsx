import { useState } from "react";
import axios from "axios";
import VoiceInput from "./VoiceInput";

function ChatBox() {
  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState(
    JSON.parse(localStorage.getItem("messages")) || []
  );

  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {
    if (!question.trim()) return;

    const userMessage = {
      type: "user",
      text: question,
    };

    setMessages((prev) => {
      const updated = [...prev, userMessage];

      localStorage.setItem(
        "messages",
        JSON.stringify(updated)
      );

      return updated;
    });

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5001/api/chat/ask",
        {
          question,
        }
      );

      const botMessage = {
        type: "bot",
        text: res.data.answer,
      };

      setMessages((prev) => {
        const updated = [...prev, botMessage];

        localStorage.setItem(
          "messages",
          JSON.stringify(updated)
        );

        return updated;
      });

      setQuestion("");
    } catch (error) {
      console.error(error);
      alert("Error getting answer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="messages">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={
              msg.type === "user"
                ? "user-wrapper"
                : "bot-wrapper"
            }
          >
            <div
              className={
                msg.type === "user"
                  ? "user-message"
                  : "bot-message"
              }
            >
              <strong>
                {msg.type === "user"
                  ? "👤 You"
                  : "🎓 CollegeGPT"}
              </strong>

              <div
                style={{
                  marginTop: "10px",
                  whiteSpace: "pre-wrap",
                }}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="bot-wrapper">
            <div className="bot-message">
              🎓 CollegeGPT is typing...
            </div>
          </div>
        )}
      </div>

      <div className="input-section">
        <input
          type="text"
          placeholder="Ask anything about college, placements, AI..."
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              askQuestion();
            }
          }}
        />

        <VoiceInput setQuestion={setQuestion} />

        <button
          className="send-btn"
          onClick={askQuestion}
        >
          ➤
        </button>
      </div>
    </div>
  );
}

export default ChatBox;