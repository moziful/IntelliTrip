"use client";

import React from "react";
import { motion } from "framer-motion";
import { LuBrain, LuShieldCheck, LuSparkles, LuCoins } from "react-icons/lu";

const FEATURES = [
  {
    id: 1,
    title: "Agentic Memory & Context",
    description: "Our AI assistant retains context from your prior travel plans, saving your preferred cuisines, activity levels, and hotel budgets for all future itineraries.",
    icon: <LuBrain className="h-6 w-6" />,
    color: "from-purple-500 to-indigo-500",
    glow: "rgba(167, 139, 250, 0.15)"
  },
  {
    id: 2,
    title: "Multi-Step Smart Reasoning",
    description: "Instead of spitting out basic lists, the planner reasons through logistics, transit routes, and destination schedules to compile cohesive day-to-day schedules.",
    icon: <LuSparkles className="h-6 w-6" />,
    color: "from-pink-500 to-rose-500",
    glow: "rgba(244, 63, 94, 0.15)"
  },
  {
    id: 3,
    title: "Dynamic Budget Optimization",
    description: "Set your budget cap and witness our engine instantly auto-allocate costs between accommodation, dining, and activities to fit your spending threshold.",
    icon: <LuCoins className="h-6 w-6" />,
    color: "from-amber-500 to-orange-500",
    glow: "rgba(251, 191, 36, 0.15)"
  }
];

export default function WhyIntelliTrip() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden">
      
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/5 dark:bg-violet-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Section Header */}
        <motion.div 
          className="flex flex-col items-center text-center space-y-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-650 dark:text-violet-300 text-xs font-bold border border-violet-200/30">
            <LuShieldCheck className="h-3.5 w-3.5" />
            <span>The IntelliTrip Difference</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-955 dark:text-white">
            Why Plan with IntelliTrip?
          </h2>
          <p className="text-sm sm:text-base text-violet-850/60 dark:text-violet-200/60 max-w-xl">
            We go beyond standard templates. Our agentic travel suite is built to learn, adapt, and build realistic travel solutions.
          </p>
        </motion.div>

        {/* Features Columns Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
        >
          {FEATURES.map((feat) => (
            <motion.div
              key={feat.id}
              variants={{
                hidden: { y: 30, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 80, damping: 15 } }
              }}
              whileHover={{ y: -6 }}
              className="relative p-8 rounded-3xl bg-white dark:bg-[#110326]/40 border border-violet-100/80 dark:border-violet-800/40 shadow-[0_8px_30px_rgba(139,92,246,0.03)] dark:shadow-none hover:shadow-[0_20px_45px_rgba(139,92,246,0.08)] transition-all duration-300 group overflow-hidden"
            >
              {/* Radial Hover Glow Background */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 10% 10%, ${feat.glow} 0%, transparent 60%)`
                }}
              />

              {/* Glowing Icon Frame */}
              <div className={`inline-flex items-center justify-center p-3.5 rounded-2xl bg-gradient-to-br ${feat.color} text-white shadow-lg shadow-violet-500/10 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feat.icon}
              </div>

              {/* Feature Content */}
              <h3 className="text-lg font-extrabold text-violet-955 dark:text-white mb-3">
                {feat.title}
              </h3>
              <p className="text-sm text-violet-800/70 dark:text-violet-200/70 leading-relaxed">
                {feat.description}
              </p>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
