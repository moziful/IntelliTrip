"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LuSparkles, 
  LuCompass, 
  LuMessageSquare, 
  LuCalendarDays, 
  LuCircleCheck, 
  LuMapPin, 
  LuPlane, 
  LuStar,
  LuCpu
} from "react-icons/lu";

const TABS = [
  {
    id: "itinerary",
    title: "Smart Itinerary Generator",
    badge: "Itineraries",
    icon: <LuCalendarDays className="h-5 w-5" />,
    description: "Enter your dates, styles, and budget, and our AI constructs a personalized, hour-by-hour day plan mapping local points of interest and scheduling transit.",
    features: ["Cohesive route scheduling", "Regenerate custom slots", "Interactive budget splits"]
  },
  {
    id: "recommend",
    title: "Smart Recommendation Engine",
    badge: "Recommendations",
    icon: <LuCompass className="h-5 w-5" />,
    description: "Our machine learning loops analyze your past destinations, favorite ratings, and activity levels to serve up tailored hidden gems you'll actually love.",
    features: ["Personalized similarity scores", "Hidden gem discoveries", "Seasonal recommendations"]
  },
  {
    id: "assistant",
    title: "AI Travel Assistant",
    badge: "24/7 Agent",
    icon: <LuMessageSquare className="h-5 w-5" />,
    description: "Chat with your travel assistant in real time. Ask about local visa regulations, weather reports, dining reservation tips, and navigation instructions.",
    features: ["Full context retention", "Simulated prompt shortcuts", "Real-time travel updates"]
  }
];

export default function AIFeatures() {
  const [activeTab, setActiveTab] = useState("itinerary");

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <motion.div 
          className="flex flex-col items-center text-center space-y-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-650 dark:text-violet-300 text-xs font-bold border border-violet-200/30">
            <LuCpu className="h-3.5 w-3.5" />
            <span>Agentic Tech Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-955 dark:text-white">
            Next-Gen AI Capabilities
          </h2>
          <p className="text-sm sm:text-base text-violet-850/60 dark:text-violet-200/60 max-w-xl">
            Experience planning travel powered by advanced agentic logic, persistent memory, and automated personalization loops.
          </p>
        </motion.div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Navigation Tabs */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left w-full p-6 rounded-3xl border transition-all duration-300 relative focus:outline-none cursor-pointer flex gap-4 group ${
                    isActive 
                      ? "border-violet-500/30 dark:border-violet-500/20" 
                      : "border-violet-500/10 dark:border-violet-500/5 hover:border-violet-500/25"
                  }`}
                >
                  {/* Sliding Background for Both Light & Dark Modes */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabBackground"
                      className="absolute inset-0 bg-white dark:bg-[#110326]/80 rounded-3xl border border-violet-500/20 dark:border-violet-500/10 shadow-lg shadow-violet-500/5 -z-10"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}

                  {/* Icon Panel */}
                  <div className={`p-3 rounded-2xl shrink-0 transition-all duration-200 ${
                    isActive 
                      ? "bg-violet-600 text-white shadow-md shadow-violet-500/20" 
                      : "bg-violet-50 dark:bg-violet-950/40 text-violet-500 dark:text-violet-400 group-hover:bg-violet-100/60 dark:group-hover:bg-violet-900/20"
                  }`}>
                    {tab.icon}
                  </div>

                  {/* Details */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase tracking-wider text-violet-500/80 dark:text-violet-400">
                        {tab.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-violet-955 dark:text-white">
                      {tab.title}
                    </h3>
                    
                    {/* Expandable description based on active status */}
                    <p className={`text-xs leading-relaxed text-violet-800/70 dark:text-violet-200/70 transition-all duration-300 ${
                      isActive ? "max-h-24 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
                    }`}>
                      {tab.description}
                    </p>

                    {/* Features checklist */}
                    {isActive && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-2">
                        {tab.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-1 text-[10px] font-extrabold text-violet-600 dark:text-violet-400">
                            <LuCircleCheck className="h-3.5 w-3.5 text-violet-500" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Visualizer Displays */}
          <div className="lg:col-span-6 flex items-center justify-center relative min-h-[380px] bg-violet-50/30 dark:bg-violet-950/10 border border-violet-200/30 dark:border-violet-800/10 p-6 sm:p-8 rounded-[36px] overflow-hidden backdrop-blur-sm shadow-inner shadow-violet-500/5">
            <AnimatePresence mode="wait">
              
              {/* ITINERARY VISUALIZER */}
              {activeTab === "itinerary" && (
                <motion.div
                  key="itinerary"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full flex flex-col gap-4 max-w-sm bg-white dark:bg-[#110326] p-5 rounded-3xl border border-violet-100 dark:border-violet-900/40 shadow-xl shadow-violet-955/5"
                >
                  <div className="flex items-center justify-between border-b border-violet-100 dark:border-violet-900/40 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-xs font-black text-violet-955 dark:text-white">AI Itinerary: Kyoto Trip</span>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-100/60 dark:bg-violet-900/30 text-violet-650 dark:text-violet-300">
                      3 Days Budget
                    </span>
                  </div>

                  {/* Day Timeline */}
                  <div className="flex flex-col gap-4 relative pl-4 border-l border-violet-100 dark:border-violet-900/30">
                    
                    {/* Item 1 */}
                    <div className="relative flex flex-col gap-1">
                      <div className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-violet-500 ring-4 ring-white dark:ring-[#110326]" />
                      <span className="text-[9px] font-bold text-violet-400 uppercase tracking-wider">09:00 AM • Morning Sight</span>
                      <h4 className="text-xs font-bold text-violet-955 dark:text-white">Fushimi Inari-taiga Shrine</h4>
                      <p className="text-[10px] text-violet-800/60 dark:text-violet-200/50">Hike the vermilion Torii gates before crowds accumulate.</p>
                    </div>

                    {/* Transit */}
                    <div className="flex items-center gap-1.5 py-1 text-[10px] text-violet-500 font-extrabold italic">
                      <LuPlane className="h-3 w-3 rotate-90" />
                      <span>Transit: Keihan Line train (15 mins)</span>
                    </div>

                    {/* Item 2 */}
                    <div className="relative flex flex-col gap-1">
                      <div className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-violet-500 ring-4 ring-white dark:ring-[#110326]" />
                      <span className="text-[9px] font-bold text-violet-400 uppercase tracking-wider">12:30 PM • Dining Spot</span>
                      <h4 className="text-xs font-bold text-violet-955 dark:text-white">Nishiki Traditional Market</h4>
                      <p className="text-[10px] text-violet-800/60 dark:text-violet-200/50">Try grilled skewers, seafood sticks, and matcha tea dessert.</p>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* RECOMMENDATION VISUALIZER */}
              {activeTab === "recommend" && (
                <motion.div
                  key="recommend"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full flex flex-col gap-4 max-w-sm"
                >
                  {/* Matching Destination Card */}
                  <div className="bg-white dark:bg-[#110326] rounded-3xl border border-violet-100 dark:border-violet-900/40 overflow-hidden shadow-xl shadow-violet-955/5 relative">
                    <div className="relative w-full h-40">
                      <Image 
                        src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80"
                        alt="Bali"
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-3 right-3 flex items-center gap-1 bg-[#110326]/90 backdrop-blur-md text-xs font-black text-amber-400 px-2 py-0.5 rounded-full border border-violet-200/10">
                        <LuStar className="h-3.5 w-3.5 fill-amber-400" />
                        <span>4.8</span>
                      </div>
                      <div className="absolute top-3 left-3 bg-violet-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md">
                        98% Match
                      </div>
                    </div>
                    
                    <div className="p-4 flex flex-col gap-1.5">
                      <h4 className="text-sm font-extrabold text-violet-955 dark:text-white">Ubud Organic Cabin</h4>
                      <p className="text-[10px] text-violet-500 font-bold flex items-center gap-0.5">
                        <LuMapPin className="h-3 w-3" />
                        <span>Bali, Indonesia • Active Retreat</span>
                      </p>
                      <p className="text-[10px] text-violet-850/60 dark:text-violet-200/50 leading-normal">
                        Based on your interest in raw nature, budget limits ($80/night), and historical temples.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* CHAT ASSISTANT VISUALIZER */}
              {activeTab === "assistant" && (
                <motion.div
                  key="assistant"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full flex flex-col gap-3 max-w-sm bg-white dark:bg-[#110326] p-5 rounded-3xl border border-violet-100 dark:border-violet-900/40 shadow-xl shadow-violet-955/5"
                >
                  {/* Chat logs */}
                  <div className="flex flex-col gap-3 max-h-[220px] overflow-hidden">
                    
                    {/* User Msg */}
                    <div className="flex flex-col items-end gap-1">
                      <div className="bg-violet-100 dark:bg-violet-950/40 border border-violet-200/10 rounded-2xl rounded-tr-none px-3.5 py-2 max-w-[80%]">
                        <p className="text-[10px] font-bold text-violet-800 dark:text-violet-300 leading-normal">
                          Which temple in Kyoto is closest to Nishiki Market?
                        </p>
                      </div>
                      <span className="text-[8px] font-bold text-violet-400 uppercase tracking-wider mr-1">You • 12:44 PM</span>
                    </div>

                    {/* AI Msg */}
                    <div className="flex flex-col items-start gap-1">
                      <div className="bg-violet-600 text-white rounded-2xl rounded-tl-none px-3.5 py-2 max-w-[85%] shadow-md shadow-violet-500/10">
                        <p className="text-[10px] font-bold leading-normal">
                          Kennin-ji Temple is the closest, about a 12-minute walk east. It is Kyoto&apos;s oldest Zen temple and features stunning twin dragon ceiling murals!
                        </p>
                      </div>
                      <span className="text-[8px] font-bold text-violet-400 uppercase tracking-wider ml-1">AI Travel Buddy • 12:44 PM</span>
                    </div>

                    {/* Typing bubble */}
                    <div className="flex items-center gap-1.5 pl-1">
                      <div className="flex gap-1 py-1 px-2.5 rounded-full bg-violet-100/50 dark:bg-violet-900/20 border border-violet-200/10">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                      <span className="text-[8px] font-bold text-violet-400">AI is drafting ideas...</span>
                    </div>

                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
