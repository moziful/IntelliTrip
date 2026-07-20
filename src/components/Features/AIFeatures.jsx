"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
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
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <SectionHeader 
          badgeText="Agentic Tech Stack"
          badgeIcon={<LuCpu className="h-3.5 w-3.5" />}
          title="Next-Gen AI Capabilities"
          description="Experience planning travel powered by advanced agentic logic, persistent memory, and automated personalization loops."
        />

        {/* Split Grid with Viewport Scroll Animations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Navigation Tabs (Slide in from Left) */}
          <motion.div 
            className="lg:col-span-6 flex flex-col gap-4"
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
          >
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
          </motion.div>

          {/* Right Column: Visualizer Displays (Slide in from Right) */}
          <motion.div 
            className="lg:col-span-6 flex items-center justify-center relative min-h-[380px] bg-violet-50/30 dark:bg-violet-950/10 border border-violet-200/30 dark:border-violet-800/10 p-6 sm:p-8 rounded-[36px] overflow-hidden backdrop-blur-sm shadow-inner shadow-violet-500/5"
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
          >
            {/* Background absolute blurred circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-500/10 dark:bg-violet-900/10 rounded-full blur-2xl pointer-events-none" />

            <AnimatePresence mode="wait">
              
              {/* Mockup Tab 1: Itinerary Generation Display */}
              {activeTab === "itinerary" && (
                <motion.div
                  key="itinerary-mock"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="w-full max-w-sm flex flex-col bg-white dark:bg-[#110326]/90 border border-violet-200/50 dark:border-violet-800/40 rounded-3xl p-5 shadow-2xl relative z-10 overflow-hidden"
                >
                  {/* Decorative glass bar */}
                  <div className="flex items-center justify-between pb-3.5 border-b border-violet-100 dark:border-violet-900/40 mb-4">
                    <div className="flex items-center gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-violet-500" />
                      <span className="text-[10px] font-black tracking-widest text-violet-400 uppercase">AI Itinerary: Kyoto Trip</span>
                    </div>
                    <span className="text-[10px] font-bold text-violet-500 bg-violet-50 dark:bg-violet-950/40 px-2 py-0.5 rounded-full border border-violet-200/20">3 Days Budget</span>
                  </div>

                  {/* Day Plan mockup list items */}
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-3 items-start border-l border-violet-100 dark:border-violet-900/30 pl-3 relative ml-1.5">
                      <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-violet-500 border-2 border-white dark:border-[#110326]" />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[8px] font-bold text-violet-400">09:00 AM • Morning Sight</span>
                        <h4 className="text-xs font-black text-violet-955 dark:text-white">Fushimi Inari-taisha Shrine</h4>
                        <p className="text-[10px] text-violet-800/70 dark:text-violet-200/70 leading-relaxed">Hike the vermilion Torii gates before crowds accumulate.</p>
                      </div>
                    </div>

                    <div className="flex gap-3 items-start border-l border-dashed border-violet-150 dark:border-violet-900/20 pl-3 relative ml-1.5 py-1">
                      <div className="absolute -left-1.5 top-3.5 h-3 w-3 rounded-full bg-violet-200 dark:bg-violet-900 border-2 border-white dark:border-[#110326] flex items-center justify-center">
                        <LuPlane className="h-1.5 w-1.5 text-violet-500 dark:text-violet-300" />
                      </div>
                      <span className="text-[9px] font-bold text-violet-500">Transit: Keihan Line train (15 mins)</span>
                    </div>

                    <div className="flex gap-3 items-start border-l border-violet-100 dark:border-violet-900/30 pl-3 relative ml-1.5">
                      <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-violet-500 border-2 border-white dark:border-[#110326]" />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[8px] font-bold text-violet-400">12:30 PM • Dining Spot</span>
                        <h4 className="text-xs font-black text-violet-955 dark:text-white">Nishiki Traditional Market</h4>
                        <p className="text-[10px] text-violet-800/70 dark:text-violet-200/70 leading-relaxed">Try grilled skewers, seafood sticks, and matcha tea dessert.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Mockup Tab 2: Recommendation Engine Display */}
              {activeTab === "recommend" && (
                <motion.div
                  key="recommend-mock"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="w-full max-w-xs bg-white dark:bg-[#110326]/90 border border-violet-200/50 dark:border-violet-800/40 rounded-3xl overflow-hidden shadow-2xl relative z-10"
                >
                  <div className="relative h-40 bg-violet-100/50 dark:bg-violet-900/10">
                    <Image
                      src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80"
                      alt="Recommended Destination: Bali"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <span className="absolute top-3 left-3 bg-violet-600/90 backdrop-blur-sm text-[8px] font-black text-white px-2 py-0.5 rounded-full border border-violet-500/20">
                      98% MATCH FOR YOU
                    </span>
                    <div className="absolute bottom-3 left-3">
                      <h4 className="text-sm font-black text-white">Ubud Sanctuary Resort</h4>
                      <p className="text-[10px] text-white/80 font-bold">Bali, Indonesia</p>
                    </div>
                  </div>
                  <div className="p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <LuStar className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                        <span className="text-xs font-black text-violet-955 dark:text-white">4.9</span>
                        <span className="text-[10px] text-violet-400 font-bold">(320 reviews)</span>
                      </div>
                      <span className="text-xs font-black text-violet-600 dark:text-violet-400">$120/night</span>
                    </div>
                    <p className="text-[10px] text-violet-800/70 dark:text-violet-200/70 leading-relaxed">Matches your budget filter and preference for yoga, tropical valleys, and organic dining.</p>
                  </div>
                </motion.div>
              )}

              {/* Mockup Tab 3: Chat Assistant Simulator */}
              {activeTab === "assistant" && (
                <motion.div
                  key="assistant-mock"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="w-full max-w-sm flex flex-col bg-white dark:bg-[#110326]/90 border border-violet-200/50 dark:border-violet-800/40 rounded-3xl p-5 shadow-2xl relative z-10"
                >
                  {/* Chat top header */}
                  <div className="flex items-center gap-2 pb-3 border-b border-violet-100 dark:border-violet-900/40 mb-4">
                    <div className="h-7 w-7 rounded-full bg-violet-650 flex items-center justify-center text-white text-[10px] font-black shadow-md shadow-violet-500/20">
                      AI
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-black text-violet-955 dark:text-white leading-none">IntelliTrip Travel Buddy</span>
                      <span className="text-[9px] font-bold text-violet-400">Agent Active • Context Loaded</span>
                    </div>
                  </div>

                  {/* Messaging bubbles */}
                  <div className="flex flex-col gap-3">
                    <div className="self-end bg-violet-600 text-white p-3 rounded-2xl rounded-tr-none text-[10px] font-extrabold max-w-[80%] shadow-md shadow-violet-500/5">
                      Can you find a nearby coffee shop in Kyoto with fast Wi-Fi and vegetarian options?
                    </div>

                    <div className="self-start bg-violet-50 dark:bg-violet-900/30 border border-violet-200/10 text-violet-955 dark:text-violet-150 p-3 rounded-2xl rounded-tl-none text-[10px] font-extrabold max-w-[85%] leading-relaxed">
                      💡 I found **Kissa Master** (5 mins walk). 
                      It features **90 Mbps** Wi-Fi, power outlets, and serves excellent vegetarian avo-toast and matcha lattes.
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
          </motion.div>

        </div>

      </div>
    </motion.section>
  );
}
