import React, { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";

function ChatArea() {
  // const messages=[
  //   { id: 1, text: "Hello! How can I help you?", sender: "user" },
  //   { id: 2, text: "Hello! How can I help you?", sender: "user" },
  //   { id: 3, text: "Hello! How can I help you?", sender: "user" }
  // ]
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! How can I help you?", sender: "AI Agent" },
  ]);
  const [input, setInput] = useState("");
  const ChatAreaEndRef = useRef(null);

  useEffect(() => {
    ChatAreaEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);
  const sendMessage = async () => {
    // console.log(input);
    try {
      const url = "http://localhost:8000/aiagent";

      const userMessage = {
        id: Date.now(),
        text: input.trim(),
        sender: "user",
      };
      setMessages((prev) => [...prev, userMessage]);
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          message: input,
        }),
      });
      if (response.status === 429) {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            text: "AI is currently busy due to token limits. Please try again shortly.",
            sender: "AI Agent",
          },
        ]);
        return;
      }
      const data = await response.json();
      console.log(data.response);
      const aiMessage = {
        id: Date.now(),
        text: data.response,
        sender: "AI Agent",
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: error.message || "Something went wrong. Please try again.",
          sender: "AI Agent",
        },
      ]);
    } finally {
      setInput("");
    }
  };
  return (
    <>
      <div
        className="flex flex-col h-[500px] w-full max-w-sm sm:max-w-lg md:max-w-2xl 
                lg:max-w-3xl xl:max-w-4xlmt-6 mx-auto border rounded-xl"
      >
        <div className="p-4 border-b font-semibold">
          <h3>AI Task Manager</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => {
            return (
              <div
                key={message.id}
                className={`flex ${
                  message.sender == "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] p-3 rounded-xl text-xs ${
                    message.sender === "user"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  <p
                    className={`flex font-bold ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {message.sender === "user" ? "You :-" : "AI Agent :-"}
                  </p>
                  <p className="m-[5px]">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[rehypeHighlight]}
                    >
                      {message.text}
                    </ReactMarkdown>
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={ChatAreaEndRef} />
        </div>
        <div className="flex gap-2 p-4 border-t">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 border rounded-lg px-3 py-2 outline-none"
            placeholder="Enter your messages..."
          />
          <button
            className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            onClick={sendMessage}
          >
            Send
          </button>
        </div>
      </div>
    </>
  );
}

export default ChatArea;
