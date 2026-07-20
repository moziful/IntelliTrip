"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LuMessageSquare, 
  LuX, 
  LuSend, 
  LuSparkles, 
  LuBot, 
  LuCompass,
  LuShieldAlert
} from "react-icons/lu";

const SUGGESTED_PROMPTS = [
  { text: "Suggest some adventure spots", icon: <LuCompass className="h-3 w-3" /> },
  { text: "How does the budget optimizer work?", icon: <LuSparkles className="h-3 w-3" /> },
  { text: "What pages can I visit here?", icon: <LuBot className="h-3 w-3" /> }
];

export default function AIChatWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hi there! I'm your IntelliTrip AI assistant. Ask me anything about planning itineraries, destination options, or navigating this app!"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: textToSend
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Simulate AI response based on context
    setTimeout(() => {
      let botResponse = "";
      const textLower = textToSend.toLowerCase();

      if (textLower.includes("adventure") || textLower.includes("spot") || textLower.includes("destination")) {
        botResponse = "Based on our trending logs, I highly recommend visiting Bali (ideal for surfing/temples) or Iceland (incredible glaciers and northern lights). You can check these out in our 'Trending Destinations' grid above!";
      } else if (textLower.includes("budget") || textLower.includes("optimize") || textLower.includes("cost")) {
        botResponse = "IntelliTrip's Dynamic Budget Optimizer splits your set travel budget dynamically. If you upgrade hotel tiers, it automatically balances dining and activity costs so you never exceed your cap.";
      } else if (textLower.includes("page") || textLower.includes("visit") || textLower.includes("where")) {
        botResponse = `You are currently viewing the '${pathname === "/" ? "Home / Landing" : pathname}' page. You can navigate to /explore to browse destinations, or login to view your personalized Dashboard!`;
      } else if (textLower.includes("hello") || textLower.includes("hi")) {
        botResponse = "Hello explorer! How can I help you plan your next dream vacation today?";
      } else {
        botResponse = "That's a great question! I can customize an itinerary for you, explain travel guidelines, or walk you through saving destination lists. Let me know if you would like me to detail some of our top hotspots!";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: botResponse
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-[320px] sm:w-[360px] h-[460px] rounded-2xl border border-violet-100/90 dark:border-violet-900/50 bg-white/95 dark:bg-[#110326]/95 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col mb-4"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-violet-650 to-indigo-500 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-xl bg-white/10 flex items-center justify-center relative">
                  <LuSparkles className="h-4.5 w-4.5 text-white animate-sparkle" />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-violet-600" />
                </div>
                <div>
                  <h4 className="text-xs font-black tracking-wide">IntelliTrip Buddy</h4>
                  <p className="text-[9px] font-bold text-violet-200">Online & ready</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="h-7 w-7 rounded-lg hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors duration-150"
              >
                <LuX className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 custom-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed font-semibold ${
                      msg.sender === "user"
                        ? "bg-violet-600 text-white rounded-br-none"
                        : "bg-violet-50 dark:bg-violet-950/40 text-violet-955 dark:text-violet-200 rounded-bl-none border border-violet-100/40 dark:border-violet-900/20"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-violet-50 dark:bg-violet-950/40 rounded-2xl rounded-bl-none px-4 py-3 border border-violet-100/40 dark:border-violet-900/20 flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            {messages.length === 1 && (
              <div className="px-4 pb-2 pt-1 flex flex-col gap-1.5">
                <span className="text-[9px] font-black text-violet-400 uppercase tracking-wider">Suggested Queries</span>
                <div className="flex flex-col gap-1.5">
                  {SUGGESTED_PROMPTS.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(prompt.text)}
                      className="w-full text-left p-2 rounded-xl border border-violet-100 dark:border-violet-900/30 bg-violet-50/30 dark:bg-violet-950/10 hover:border-violet-300 dark:hover:border-violet-750 text-[10px] font-extrabold text-violet-700 dark:text-violet-300 transition-all duration-150 flex items-center gap-1.5 cursor-pointer"
                    >
                      {prompt.icon}
                      <span>{prompt.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 border-t border-violet-100 dark:border-violet-900/30 flex gap-2 items-center bg-white/50 dark:bg-[#110326]/50"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask travel buddy..."
                className="flex-1 bg-violet-50 dark:bg-[#110326]/90 border border-violet-150 dark:border-violet-850 text-xs font-semibold text-violet-955 dark:text-white px-3 py-2 rounded-xl placeholder-violet-400 focus:outline-none focus:border-violet-500"
              />
              <button
                type="submit"
                className="h-8 w-8 rounded-xl bg-violet-600 hover:bg-violet-700 text-white flex items-center justify-center cursor-pointer shadow-md shadow-violet-500/10 hover:scale-105 transition-all duration-150 shrink-0"
              >
                <LuSend className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full bg-gradient-to-tr from-violet-650 to-indigo-500 hover:scale-105 shadow-lg shadow-violet-500/20 flex items-center justify-center text-white cursor-pointer relative group focus:outline-none"
        >
          <span className="absolute inset-0 rounded-full bg-violet-500/20 group-hover:scale-110 transition-transform duration-300 pointer-events-none animate-ping" style={{ animationDuration: "2.5s" }} />
          <LuSparkles className="h-6 w-6 animate-sparkle" />
        </button>
      )}
    </div>
  );
}
