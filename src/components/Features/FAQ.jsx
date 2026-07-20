"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuCircleHelp, LuPlus, LuMinus } from "react-icons/lu";
import SectionHeader from "../ui/SectionHeader";

const FAQ_ITEMS = [
  {
    id: 1,
    question: "How does the AI Itinerary Generator work?",
    answer: "Our AI travel engine takes your destination, budget limits, travel style, and duration, and reasons through daily logisitical routes, transit times, and destination schedules. It coordinates points of interest in real-time to generate a cohesive hour-by-hour day plan."
  },
  {
    id: 2,
    question: "Can I customize the generated itineraries?",
    answer: "Absolutely! You can regenerate individual time slots, swap out dining options for custom spots, or adjust the entire day structure. Our AI assistant will automatically recalculate transit routes and budget updates to fit your changes."
  },
  {
    id: 3,
    question: "Does IntelliTrip save my preferences for future trips?",
    answer: "Yes. With Agentic Memory, IntelliTrip remembers your dietary restrictions, preferred activity levels, hotel style preferences, and daily budget parameters. It uses this context to personalize all future itineraries without you needing to re-enter them."
  },
  {
    id: 4,
    question: "How does the Dynamic Budget Optimization work?",
    answer: "When you set a budget cap, our engine auto-allocates funds dynamically between lodging, dining, activities, and transport based on historical costs. If you choose to spluge on a hotel, the AI adjusts other costs down to keep you under your cap."
  },
  {
    id: 5,
    question: "Can I access my itineraries offline?",
    answer: "Yes, authenticated users can save their generated itineraries to their profile, allowing them to view complete day logs, saved spots, maps, and offline travel guides directly on mobile or desktop."
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full py-8 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 dark:bg-indigo-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading Info */}
          <div className="lg:col-span-5 flex flex-col items-start text-left space-y-4 lg:sticky lg:top-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-650 dark:text-violet-300 text-xs font-bold border border-violet-200/30">
              <LuCircleHelp className="h-3.5 w-3.5" />
              <span>Frequently Asked Questions</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-955 dark:text-white leading-tight">
              Got Questions? <br className="hidden lg:inline" />
              <span className="bg-gradient-to-r from-violet-650 to-indigo-500 bg-clip-text text-transparent dark:from-violet-400 dark:to-indigo-300">
                We Have Answers
              </span>
            </h2>
            
            <p className="text-sm sm:text-base text-violet-850/70 dark:text-violet-200/70 max-w-md leading-relaxed">
              Learn more about how our agentic AI travel planner constructs itineraries, optimizes budgets, and personalizes trips to fit your lifestyle.
            </p>
          </div>

          {/* Right Column: FAQ Accordions List */}
          <div className="lg:col-span-7 flex flex-col gap-2 w-full">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-3xl border border-violet-100/80 dark:border-violet-850 bg-white/70 dark:bg-[#110326]/40 backdrop-blur-md overflow-hidden transition-all duration-300 shadow-[0_8px_30px_rgba(139,92,246,0.02)]"
                >
                  <button
                    onClick={() => toggleFAQ(item.id)}
                    className="w-full flex items-center justify-between py-2 px-6 text-left cursor-pointer focus:outline-none group"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-violet-955 dark:text-white group-hover:text-violet-650 dark:group-hover:text-violet-400 transition-colors duration-250">
                      {item.question}
                    </span>
                    <div className={`p-1.5 rounded-xl bg-violet-50 dark:bg-violet-950/40 text-violet-500 dark:text-violet-400 group-hover:bg-violet-100/80 dark:group-hover:bg-violet-900/35 transition-all duration-200 shrink-0 ml-4`}>
                      {isOpen ? <LuMinus className="h-4 w-4" /> : <LuPlus className="h-4 w-4" />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-2 pt-0.5 text-xs sm:text-sm leading-relaxed text-violet-800/80 dark:text-violet-200/70 border-t border-violet-100/40 dark:border-violet-900/20">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </motion.section>
  );
}
