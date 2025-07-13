import { Send } from "@mui/icons-material";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import axios from "axios";

type Message = {
  text: string;
  isUser: boolean;
  id?: number;
  isLoading?: boolean;
};

export default function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [showWelcome, setShowWelcome] = useState(true);
  const [loading, setLoading] = useState(false);

  const exampleQuestions = [
    "How do I perform a proper squat?",
    "How to apply dark mode in react",
    "Give me some DSA questions",
    "How to make banana shake",
  ];

  const handleSendMessage = async () => {
    const trimmed = message.trim();
    if (!trimmed) return;

    // Add user message
    setMessages((prev) => [...prev, { text: trimmed, isUser: true }]);
    setMessage("");
    setShowWelcome(false);
    setLoading(true);

    // Add loading placeholder for AI
    const loadingId = Date.now(); // Unique ID for temporary loading message
    setMessages((prev) => [
      ...prev,
      { text: "Thinking...", isUser: false, isLoading: true, id: loadingId },
    ]);

    try {
      const chatHistory = [
        { role: "system", content: "You are a helpful fitness coach." },
        { role: "user", content: trimmed },
      ];

      const response = await axios.post("/api/chat", {
        messages: chatHistory,
      });

      const content = response.data?.choices?.[0]?.message?.content;

      if (content) {
        // Remove "typing..." message and add actual AI response
        setMessages((prev) =>
          prev
            .filter((msg) => msg.id !== loadingId) // Remove loading
            .concat({ text: content, isUser: false })
        );
      } else {
        console.error("No content in response", response.data);
      }
    } catch (error) {
      console.error("Request failed:", error);
      // Optionally replace "typing..." with error message
      setMessages((prev) =>
        prev
          .filter((msg) => msg.id !== loadingId)
          .concat({
            text: "Something went wrong. Please try again.",
            isUser: false,
          })
      );
    }

    setLoading(false);
  };

  const handleExampleQuestion = async (question: string) => {
    setMessage(question);
    await new Promise((r) => setTimeout(r, 100)); // Small delay to ensure state updates
    await handleSendMessage();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center bg-gray-800 p-2 rounded-b-lg">
      <div className=" rounded-xl shadow-lg overflow-hidden">
        {showWelcome && (
          <>
            {/* Header - Only shown initially */}
            <div className="bg-gray-600 text-white p-3 text-sm">
              <h1 className=" font-bold">Welcome to your AI ChatBot!</h1>
              <p className="mt-2">Ask me anything.</p>
            </div>

            {/* Suggested Questions - Only shown initially */}
            <div className="p-3">
              <p className="text-gray-100 mb-2">Try asking:</p>
              <div className="space-y-1.5">
                {exampleQuestions.map((question, index) => (
                  <button
                    key={index}
                    className="bg-gray-300 hover:bg-gray-300 text-gray-800 p-1 rounded-lg text-left transition-colors text-sm"
                    onClick={() => handleExampleQuestion(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Chat Area - Always visible */}
        <div
          className={`p-2 ${
            showWelcome ? "h-12" : "h-[300px]"
          } overflow-y-auto bg-gray-600 rounded-b-xl mb-3`}
        >
          {messages.length === 0 && showWelcome ? (
            <div className="h-full flex items-center justify-center text-gray-100">
              Your conversation will appear here...
            </div>
          ) : (
            messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-3 ${msg.isUser ? "text-right" : "text-left"}`}
              >
                <div
                  className={`inline-block p-3 rounded-lg max-w-md mx-auto ${
                    msg.isUser
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Input Area - Always visible */}
        <div className="p-1 border-t border-gray-300 bg-gray-500">
          <div className="flex items-center">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about fitness or workouts..."
              className="flex-1 p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-100"
            />
            <button
              onClick={handleSendMessage}
              disabled={!message.trim() || loading}
              className="ml-2 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
