import { Send } from "@mui/icons-material";
import { useState } from "react";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    Array<{ text: string; isUser: boolean }>
  >([]);
  const [showWelcome, setShowWelcome] = useState(true);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, { text: message, isUser: true }]);
      setMessage("");
      setShowWelcome(false);

      // Simulate AI response after 1 second
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            text: "I'm analyzing your question about fitness. Here's what I recommend...",
            isUser: false,
          },
        ]);
      }, 1000);
    }
  };

  const handleExampleQuestion = (question: string) => {
    setMessage(question);
    handleSendMessage();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const resetChat = () => {
    setShowWelcome(true);
    setMessages([]);
  };

  const exampleQuestions = [
    "How do I perform a proper squat?",
    "What's a good beginner workout routine?",
    "How often should I train each muscle group?",
    "What's the best way to lose belly fat?",
  ];

  return (
    <div className="flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className=" bg-white rounded-xl shadow-lg overflow-hidden">
        {showWelcome ? (
          <>
            {/* Header - Only shown initially */}
            <div className="bg-blue-600 text-white p-3 text-sm">
              <h1 className=" font-bold">Welcome to your AI Gym Trainer!</h1>
              <p className="mt-2">
                Ask me anything about workouts, exercise technique, or upload a
                photo of gym equipment for guidance.
              </p>
            </div>

            {/* Suggested Questions - Only shown initially */}
            <div className="p-6">
              <p className="text-gray-600 mb-4">Try asking:</p>
              <div className=" gap-3">
                {exampleQuestions.map((question, index) => (
                  <button
                    key={index}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 p-3 rounded-lg text-left transition-colors text-sm"
                    onClick={() => handleExampleQuestion(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Back button when in chat mode */
          <div className="bg-blue-600 text-white p-4 flex items-center">
            <h2 className="text-xl font-bold">AI Gym Trainer</h2>
          </div>
        )}

        {/* Chat Area - Always visible */}
        <div
          className={`p-4 ${
            showWelcome ? "h-10" : "h-96"
          } overflow-y-auto bg-gray-50`}
        >
          {messages.length === 0 && showWelcome ? (
            <div className="h-full flex items-center justify-center text-gray-500">
              Your conversation will appear here...
            </div>
          ) : (
            messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-3 ${msg.isUser ? "text-right" : "text-left"}`}
              >
                <div
                  className={`inline-block p-3 rounded-lg max-w-xs md:max-w-md ${
                    msg.isUser
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Input Area - Always visible */}
        <div className="p-2 border-t border-gray-200 bg-white">
          <div className="flex items-center">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about fitness or workouts..."
              className="flex-1 p-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="ml-2 p-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 transition-colors"
            >
              <Send />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
