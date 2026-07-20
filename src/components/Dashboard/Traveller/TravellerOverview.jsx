"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  LuMapPin,
  LuHeart,
  LuLuggage,
  LuSparkles,
  LuTrendingUp,
  LuCalendar,
  LuDollarSign,
  LuGlobe,
} from "react-icons/lu";

const MOCK_STATS = [
  { label: "Total Trips", value: "12", icon: <LuLuggage className="h-5 w-5" />, trend: "+3", color: "violet" },
  { label: "Saved Places", value: "28", icon: <LuHeart className="h-5 w-5" />, trend: "+5", color: "rose" },
  { label: "Countries", value: "7", icon: <LuGlobe className="h-5 w-5" />, trend: "+1", color: "emerald" },
  { label: "AI Plans", value: "15", icon: <LuSparkles className="h-5 w-5" />, trend: "+4", color: "amber" },
];

const MOCK_TRIPS = [
  { id: 1, destination: "Santorini, Greece", dates: "Aug 15 - Aug 22", budget: "$2,400", status: "upcoming", image: "🇬🇷" },
  { id: 2, destination: "Kyoto, Japan", dates: "Sep 5 - Sep 12", budget: "$3,100", status: "planned", image: "🇯🇵" },
  { id: 3, destination: "Banff, Canada", dates: "Oct 1 - Oct 7", budget: "$1,800", status: "planned", image: "🇨🇦" },
];

const MOCK_RECENT_ITINERARIES = [
  { id: 1, title: "5-Day Bali Adventure", createdAt: "2 days ago", style: "Adventure" },
  { id: 2, title: "Paris Cultural Tour", createdAt: "5 days ago", style: "Cultural" },
  { id: 3, title: "Tokyo Budget Trip", createdAt: "1 week ago", style: "Budget" },
];

const colorMap = {
  violet: { bg: "bg-violet-500/10", text: "text-violet-600 dark:text-violet-400", trend: "text-violet-500" },
  rose: { bg: "bg-rose-500/10", text: "text-rose-600 dark:text-rose-400", trend: "text-rose-500" },
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400", trend: "text-emerald-500" },
  amber: { bg: "bg-amber-500/10", text: "text-amber-600 dark:text-amber-400", trend: "text-amber-500" },
};

const statusBadge = {
  upcoming: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  planned: "bg-violet-500/10 text-violet-600 border-violet-500/20",
  completed: "bg-gray-500/10 text-gray-600 border-gray-500/20",
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export default function TravellerOverview({ user }) {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
      {/* Welcome */}
      <motion.div variants={item}>
        <h1 className="text-lg font-black text-violet-955 dark:text-white">
          Welcome back, <span className="text-violet-600 dark:text-violet-400">{user?.name?.split(" ")[0] || "Traveller"}</span> 👋
        </h1>
        <p className="text-xs font-semibold text-violet-800/50 dark:text-violet-300/50 mt-1">
          Here&apos;s what&apos;s happening with your travel plans.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {MOCK_STATS.map((stat) => {
          const c = colorMap[stat.color];
          return (
            <div
              key={stat.label}
              className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <div className={`h-9 w-9 rounded-xl ${c.bg} flex items-center justify-center ${c.text}`}>
                  {stat.icon}
                </div>
                <span className={`text-[10px] font-black flex items-center gap-0.5 ${c.trend}`}>
                  <LuTrendingUp className="h-3 w-3" />
                  {stat.trend}
                </span>
              </div>
              <div>
                <p className="text-xl font-black text-violet-955 dark:text-white">{stat.value}</p>
                <p className="text-[10px] font-bold text-violet-800/50 dark:text-violet-300/50 uppercase tracking-wider">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Two-Column Layout */}
      <div className="grid lg:grid-cols-5 gap-4">
        {/* Upcoming Trips */}
        <motion.div variants={item} className="lg:col-span-3 bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider">Upcoming Trips</h2>
            <span className="text-[10px] font-bold text-violet-500 cursor-pointer hover:underline">View All</span>
          </div>
          <div className="flex flex-col gap-3">
            {MOCK_TRIPS.map((trip) => (
              <div
                key={trip.id}
                className="flex items-center gap-4 p-3 rounded-xl bg-violet-50/50 dark:bg-violet-950/20 border border-violet-100/50 dark:border-violet-900/20"
              >
                <div className="text-2xl w-10 text-center shrink-0">{trip.image}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-violet-955 dark:text-white truncate">{trip.destination}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-semibold text-violet-600/60 dark:text-violet-400/60 flex items-center gap-1">
                      <LuCalendar className="h-3 w-3" />{trip.dates}
                    </span>
                    <span className="text-[10px] font-semibold text-violet-600/60 dark:text-violet-400/60 flex items-center gap-1">
                      <LuDollarSign className="h-3 w-3" />{trip.budget}
                    </span>
                  </div>
                </div>
                <span className={`text-[9px] font-black px-2 py-1 rounded-full border capitalize ${statusBadge[trip.status]}`}>
                  {trip.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent AI Itineraries */}
        <motion.div variants={item} className="lg:col-span-2 bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider">AI Itineraries</h2>
            <span className="text-[10px] font-bold text-violet-500 cursor-pointer hover:underline">View All</span>
          </div>
          <div className="flex flex-col gap-3">
            {MOCK_RECENT_ITINERARIES.map((it) => (
              <div
                key={it.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-violet-50/50 dark:bg-violet-950/20 border border-violet-100/50 dark:border-violet-900/20"
              >
                <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-violet-500 to-indigo-500 flex items-center justify-center shrink-0">
                  <LuSparkles className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-violet-955 dark:text-white truncate">{it.title}</p>
                  <p className="text-[10px] font-semibold text-violet-600/50 dark:text-violet-400/50">{it.style} • {it.createdAt}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Budget Chart Placeholder */}
      <motion.div variants={item} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-5">
        <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider mb-4">Budget Overview</h2>
        <div className="flex items-end gap-2 h-32">
          {["Flights", "Hotels", "Food", "Activities", "Transport", "Shopping"].map((cat, i) => {
            const heights = [65, 85, 45, 55, 35, 40];
            return (
              <div key={cat} className="flex-1 flex flex-col items-center gap-1.5">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${heights[i]}%` }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
                  className="w-full rounded-lg bg-gradient-to-t from-violet-600 to-violet-400 dark:from-violet-500 dark:to-violet-300 opacity-80"
                />
                <span className="text-[8px] font-bold text-violet-600/60 dark:text-violet-400/60 truncate w-full text-center">{cat}</span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
