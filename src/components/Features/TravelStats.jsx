"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  LuTrendingUp, 
  LuClock, 
  LuUsers,
  LuGlobe,
  LuCircleCheck
} from "react-icons/lu";
import SectionHeader from "../ui/SectionHeader";

const STATS_CARDS = [
  {
    id: 1,
    value: "100K+",
    label: "Trips Planned",
    description: "Personalized itineraries auto-generated and customized across the globe.",
    icon: <LuTrendingUp className="h-6 w-6" />,
    color: "from-violet-500 to-indigo-500",
    visual: (
      <div className="flex flex-col gap-2 mt-4 w-full">
        <div className="flex items-center justify-between text-[10px] font-bold text-violet-400">
          <span>Adventure</span>
          <span>45%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-violet-100 dark:bg-violet-950 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full" style={{ width: "45%" }} />
        </div>
        <div className="flex items-center justify-between text-[10px] font-bold text-violet-400">
          <span>Relaxation</span>
          <span>35%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-violet-100 dark:bg-violet-950 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full" style={{ width: "35%" }} />
        </div>
      </div>
    )
  },
  {
    id: 2,
    value: "99.8%",
    label: "Recommendation Accuracy",
    description: "Our agentic learning loop adapts perfectly to match your personal budget & tastes.",
    icon: <LuCircleCheck className="h-6 w-6" />,
    color: "from-pink-500 to-rose-500",
    visual: (
      <div className="flex items-center gap-3 mt-4">
        <div className="relative h-12 w-12 rounded-full border-4 border-rose-500/20 flex items-center justify-center">
          <span className="text-[10px] font-black text-rose-500">99%</span>
          <div className="absolute inset-0 rounded-full border-4 border-rose-500 border-t-transparent animate-spin" style={{ animationDuration: "3s" }} />
        </div>
        <div className="flex flex-col text-[10px] font-bold text-violet-400">
          <span>Feedback loop active</span>
          <span className="text-emerald-500 font-extrabold flex items-center gap-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Optimal Match
          </span>
        </div>
      </div>
    )
  },
  {
    id: 3,
    value: "50+",
    label: "Global Hotspots",
    description: "Supported countries and tourist capitals with real-time dining & transit logs.",
    icon: <LuGlobe className="h-6 w-6" />,
    color: "from-blue-500 to-cyan-500",
    visual: (
      <div className="flex flex-wrap gap-1.5 mt-4">
        {["Japan", "Bali", "Italy", "Iceland", "France", "Spain"].map((country, idx) => (
          <span key={idx} className="text-[9px] font-extrabold px-2 py-0.5 bg-violet-50 dark:bg-violet-950/40 border border-violet-200/30 dark:border-violet-800/20 text-violet-650 dark:text-violet-350 rounded-lg">
            {country}
          </span>
        ))}
      </div>
    )
  },
  {
    id: 4,
    value: "24/7",
    label: "Uptime Availability",
    description: "Real-time AI Travel Buddy responds instantly to itinerary changes or questions.",
    icon: <LuClock className="h-6 w-6" />,
    color: "from-amber-500 to-orange-500",
    visual: (
      <div className="flex flex-col gap-1.5 mt-4">
        <div className="flex items-center justify-between text-[8px] font-bold text-violet-400">
          <span>AI response latency</span>
          <span>&lt; 1.2s</span>
        </div>
        <div className="flex items-end gap-1 h-8 justify-between px-1">
          {[4, 6, 3, 7, 5, 8, 4, 6, 7, 5, 9, 7].map((h, i) => (
            <div 
              key={i} 
              className="w-1.5 bg-amber-500/40 rounded-t-sm" 
              style={{ height: `${h * 10}%` }}
            />
          ))}
        </div>
      </div>
    )
  }
];

export default function TravelStats() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/5 dark:bg-violet-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Section Header */}
        <SectionHeader 
          badgeText="Real-time Metrics"
          badgeIcon={<LuUsers className="h-3.5 w-3.5" />}
          title="Empowering Journeys with Real Data"
          description="See how IntelliTrip orchestrates thousands of daily planning decisions to construct optimal travel solutions."
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_CARDS.map((card) => (
            <div
              key={card.id}
              className="relative p-6 rounded-3xl bg-white dark:bg-[#110326]/40 border border-violet-100/80 dark:border-violet-850 shadow-[0_8px_30px_rgba(139,92,246,0.03)] dark:shadow-none hover:shadow-[0_20px_45px_rgba(139,92,246,0.08)] hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Glowing Icon Frame */}
                <div className={`inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br ${card.color} text-white shadow-lg shadow-violet-500/10 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {card.icon}
                </div>

                {/* Metric value and label */}
                <h3 className="text-4xl font-black text-violet-955 dark:text-white tracking-tight mb-1">
                  {card.value}
                </h3>
                <h4 className="text-sm font-extrabold text-violet-800 dark:text-violet-100 mb-2">
                  {card.label}
                </h4>
                <p className="text-xs text-violet-800/70 dark:text-violet-200/70 leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Graphic Visualizer */}
              {card.visual}

            </div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}
