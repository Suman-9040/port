import { useState } from "react";

const responses = {
  hello: "Hi! 👋 I'm Humankisar's assistant.",
  skills: "He works with React, Node.js, MongoDB, and AI tools.",
  projects: "He built E-commerce apps, dashboards, and AI apps.",
  contact: "Email: your@email.com",
};

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);

  const getReply = (text) => {
    const key = text.toLowerCase();
    return responses[key] || "Ask about skills, projects, or contact.";
  };

  const sendMessage = () => {
    if (!input) return;

    const userMsg = { role: "user", content: input };
    const botMsg = { role: "bot", content: getReply(input) };

    setMessages([...messages, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-white text-black px-4 py-3 rounded-full"
      >
        💬
      </button>

      {open && (
        <div className="fixed bottom-20 right-6 w-80 h-96 bg-black border border-gray-700 rounded-xl flex flex-col">
          <div className="p-3 border-b border-gray-700">Assistant</div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "text-right" : ""}>
                {m.content}
              </div>
            ))}
          </div>

          <div className="flex p-2 border-t border-gray-700">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-gray-800 text-white px-2 py-1"
            />
            <button onClick={sendMessage} className="ml-2">
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}