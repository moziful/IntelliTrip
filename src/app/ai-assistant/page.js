"use client";

import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { LuSparkles, LuSend, LuUser, LuBot, LuInfo, LuSettings, LuLightbulb } from "react-icons/lu";
import { motion } from "framer-motion";

export default function AIAssistantPage() {
  const { user, isPending } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I am your IntelliTrip AI Assistant. Ask me anything about planning your next holiday, optimizing your budget, or navigating through your dashboard."
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!isPending && !user) {
      router.push("/login");
    }
  }, [user, isPending]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          pathname
        })
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", text: data.text }]);
    } catch (err) {
      console.error("AI response fetch error:", err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Oops! I encountered an issue connecting to my network. Please try again." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    "What are the key features of IntelliTrip?",
    "Plan a 3-day budget trip to Paris",
    "How does dynamic budget optimization work?",
    "Where can I find my saved favorites?"
  ];

  if (isPending) {
    return (
      <div className="flex-1 flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
          <p className="text-xs font-bold text-violet-500/60">Booting AI Engine...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 flex flex-col h-[calc(100vh-80px)]">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-3 mb-6 shrink-0">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-650 dark:text-violet-300 text-xs font-bold border border-violet-200/30">
          <LuSparkles className="h-3.5 w-3.5 text-violet-500 animate-pulse" />
          <span>Interactive Co-Pilot</span>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-violet-955 dark:text-white">
          IntelliTrip AI Travel Assistant
        </h1>
      </div>

      {/* Chat Area Container */}
      <div className="flex-1 min-h-0 bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl flex flex-col shadow-sm overflow-hidden mb-4">
        
        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 max-w-[80%] ${
                msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              }`}
            >
              <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 shadow-sm border ${
                msg.role === "user" 
                  ? "bg-violet-650 text-white border-violet-600" 
                  : "bg-white dark:bg-[#110326] text-violet-650 dark:text-violet-300 border-violet-100 dark:border-violet-900/20"
              }`}>
                {msg.role === "user" ? <LuUser className="h-4 w-4" /> : <LuBot className="h-4 w-4" />}
              </div>
              <div className={`p-4 rounded-2xl text-xs leading-relaxed font-semibold ${
                msg.role === "user"
                  ? "bg-violet-650 text-white rounded-tr-none shadow-md shadow-violet-500/5"
                  : "bg-violet-50/40 dark:bg-[#070112]/50 text-violet-855 dark:text-violet-200 rounded-tl-none border border-violet-100/55 dark:border-violet-900/10"
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="flex items-start gap-3 max-w-[80%] mr-auto animate-pulse">
              <div className="h-8 w-8 rounded-full bg-violet-100 dark:bg-violet-900/30 border border-violet-100 dark:border-violet-900/20 flex items-center justify-center shrink-0 text-violet-500">
                <LuBot className="h-4 w-4" />
              </div>
              <div className="p-4 bg-violet-50/40 dark:bg-[#070112]/50 text-xs text-violet-600/50 rounded-2xl rounded-tl-none border border-violet-100/55 dark:border-violet-900/10 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="h-2 w-2 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="h-2 w-2 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* Suggested Prompt Cards */}
        {messages.length === 1 && (
          <div className="p-6 border-t border-violet-100 dark:border-violet-900/20 bg-violet-50/20 dark:bg-transparent shrink-0">
            <h4 className="text-[10px] font-bold text-violet-500/70 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <LuLightbulb className="h-3.5 w-3.5 text-amber-500 fill-amber-500/10" /> Suggested Starters
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {samplePrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => setInput(prompt)}
                  className="p-3 text-left text-[11px] font-semibold text-violet-850 dark:text-violet-300 bg-white dark:bg-[#110326]/60 border border-violet-100 dark:border-violet-800/40 rounded-xl hover:border-violet-500/40 hover:bg-violet-50/40 dark:hover:bg-violet-900/20 cursor-pointer transition-all"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Footer Bar */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-violet-100 dark:border-violet-900/30 bg-violet-50/20 dark:bg-transparent flex gap-3 items-center shrink-0">
          <input
            type="text"
            placeholder="Type your holiday query or plan requirement..."
            value={input}
            disabled={loading}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-white dark:bg-[#070112]/40 text-xs font-semibold text-violet-955 dark:text-white focus:outline-none focus:border-violet-500/80 transition-all disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="h-10 w-10 rounded-xl bg-gradient-to-r from-violet-650 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 text-white flex items-center justify-center shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
          >
            <LuSend className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
