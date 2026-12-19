
import React, { useState, useEffect, useRef } from "react";

const ChatBox = () => {
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi 👋 I'm your Women Safety Assistant. You can talk to me if you feel stressed, unsafe, or need help.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getBotReply = (text) => {
    const msg = text.toLowerCase().replace(/[^\w\s]/gi, "");
    const match = (words) => words.some((word) => msg.includes(word));

    if (match(["hello", "hi", "hey"])) return "Hello 👋 I'm here to help you. You can share your problem with me.";
    if (match(["stress", "stressed", "tension", "pressure"])) return "💙 Try slow deep breaths and talking to someone you trust.";
    if (match(["sad", "depressed", "unhappy"])) return "💛 It's okay to feel sad. Listen to music, take a short walk, or talk to someone.";
    if (match(["scared", "afraid", "fear", "unsafe"])) return "⚠️ Move to a safe place immediately and contact emergency support (Call 112 or Women Helpline 1091).";
    if (match(["harass", "harassment", "molest", "stalk"])) return "🚨 Harassment is a crime. IPC Section 354 protects women. Call Women Helpline 1091.";
    return `Thank you for reaching out. Your safety is important.\n\n📞 Helplines:\nEmergency: 112\nWomen Helpline: 181\nPolice: 100\nCyber Crime: 1930`;
  };

  const typeReply = (reply) => {
    let index = 0;
    const botMessage = { from: "bot", text: "" };
    setMessages((prev) => [...prev, botMessage]);

    const typing = setInterval(() => {
      botMessage.text += reply[index];
      setMessages((prev) => [...prev.slice(0, -1), botMessage]);
      index++;
      if (index === reply.length) clearInterval(typing);
    }, 25);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    const userInput = input;
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const reply = getBotReply(userInput);
      setLoading(false);
      typeReply(reply);
    }, 700);
  };

  return (
    <section className="min-h-screen bg-rose-50 flex flex-col items-center pt-28 pb-28">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-5 border border-rose-100 flex flex-col">
        <h2 className="text-2xl font-bold text-rose-600 mb-4 text-center">
          🤖 Women Safety Assistant
        </h2>

        <div className="flex-1 h-96 sm:h-80 overflow-y-auto border border-rose-200 rounded-lg p-3 space-y-3">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-2 rounded-lg whitespace-pre-line ${
                msg.from === "user" ? "bg-rose-100 text-right" : "bg-pink-50 text-left"
              }`}
            >
              {msg.text}
            </div>
          ))}
          {loading && <p className="text-gray-500 italic">Thinking...</p>}
          <div ref={scrollRef}></div>
        </div>

        <div className="mt-4 flex">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Share your problem..."
            className="flex-grow border border-rose-300 rounded-l-lg p-2 outline-none"
          />
          <button
            onClick={handleSend}
            className="bg-rose-600 text-white px-4 rounded-r-lg hover:bg-rose-700"
          >
            Send
          </button>
        </div>
      </div>
    </section>
  );
};

export default ChatBox;