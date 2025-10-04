import React, { useState } from "react";

export default function Chatbot() {
  const [messages, setMessages] = useState(
    JSON.parse(localStorage.getItem("unity_chat") || "[]")
  );
  const [input, setInput] = useState("");

  const send = (e) => {
    e.preventDefault();
    if (!input) return;
    const userMsg = { id: Date.now(), from: "user", text: input };
    const botMsg = {
      id: Date.now() + 1,
      from: "bot",
      text: `🤖 Auto-reply: We received "${input}". Please check the Notice Board or ask Admin.`,
    };
    const next = [...messages, userMsg, botMsg];
    setMessages(next);
    localStorage.setItem("unity_chat", JSON.stringify(next));
    setInput("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-600 to-purple-700 px-6 py-10 text-white">
      <div className="max-w-4xl mx-auto rounded-2xl bg-indigo-800 bg-opacity-40 shadow-xl p-8">
        <h2 className="text-3xl font-bold text-yellow-300 mb-6 text-center">
          UnityStay Chatbot 🤖
        </h2>

        {/* Chat window */}
        <div className="h-80 overflow-y-auto p-4 bg-indigo-900 bg-opacity-30 rounded-xl shadow-inner mb-6">
          {messages.length === 0 && (
            <div className="text-gray-300 text-center mt-20">
              No messages yet. Start the conversation!
            </div>
          )}
          {messages.map((m) => (
            <div
              key={m.id}
              className={`mb-4 flex ${
                m.from === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs p-3 rounded-xl shadow ${
                  m.from === "user"
                    ? "bg-yellow-400 text-indigo-900 rounded-br-none"
                    : "bg-white text-indigo-900 rounded-bl-none"
                }`}
              >
                <div className="text-xs opacity-70 mb-1">{m.from}</div>
                <div className="text-sm font-medium">{m.text}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Input box */}
        <form onSubmit={send} className="flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl border border-yellow-300 shadow-sm focus:ring-2 focus:ring-yellow-400 outline-none text-indigo-900"
            placeholder="Type your message..."
          />
          <button
            className="px-5 py-2 bg-yellow-400 hover:bg-yellow-500 text-indigo-900 font-bold rounded-xl shadow transition"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
