"use client";

import React, { useState } from "react";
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

export default function TravellerOverview({ user, destinations = [], trips = [], favorites = [], reviews = [] }) {
  const stats = [
    { label: "Total Trips", value: trips.length.toString(), icon: <LuLuggage className="h-5 w-5" />, trend: `+${trips.filter(t => t.status === "upcoming").length}`, color: "violet" },
    { label: "Saved Places", value: favorites.length.toString(), icon: <LuHeart className="h-5 w-5" />, trend: `+${favorites.length}`, color: "rose" },
    { label: "Countries", value: [...new Set(destinations.map(d => d.country))].length.toString() || "0", icon: <LuGlobe className="h-5 w-5" />, trend: "+1", color: "emerald" },
    { label: "Total Places", value: destinations.length.toString(), icon: <LuSparkles className="h-5 w-5" />, trend: `+${destinations.length}`, color: "amber" },
  ];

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
        {stats.map((stat) => {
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
          </div>
          <div className="flex flex-col gap-3">
            {trips.slice(0, 3).map((trip) => (
              <div
                key={trip._id}
                className="flex items-center gap-4 p-3 rounded-xl bg-violet-50/50 dark:bg-violet-950/20 border border-violet-100/50 dark:border-violet-900/20"
              >
                <div className="text-2xl w-10 text-center shrink-0">✈️</div>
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
                <span className={`text-[9px] font-black px-2 py-1 rounded-full border capitalize ${statusBadge[trip.status] || statusBadge.planned}`}>
                  {trip.status}
                </span>
              </div>
            ))}
            {trips.length === 0 && (
              <p className="text-xs text-violet-500/60 text-center py-6">No trips planned yet.</p>
            )}
          </div>
        </motion.div>

        {/* Recent AI Itineraries */}
        <motion.div variants={item} className="lg:col-span-2 bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider">Top Destinations</h2>
          </div>
          <div className="flex flex-col gap-3">
            {destinations.slice(0, 3).map((dest) => (
              <div
                key={dest._id}
                className="flex items-center gap-3 p-3 rounded-xl bg-violet-50/50 dark:bg-violet-950/20 border border-violet-100/50 dark:border-violet-900/20"
              >
                <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-violet-500 to-indigo-500 flex items-center justify-center shrink-0">
                  <LuSparkles className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-violet-955 dark:text-white truncate">{dest.title}</p>
                  <p className="text-[10px] font-semibold text-violet-600/50 dark:text-violet-400/50">{dest.category} • Budget ${dest.budget}</p>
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

      {/* AI Smart Recommendation Engine */}
      <motion.div variants={item} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-5">
        <div className="flex items-center gap-1.5 mb-4">
          <LuSparkles className="h-4 w-4 text-violet-600 animate-pulse" />
          <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider">AI Smart Recommendations</h2>
        </div>
        
        {(() => {
          // Analyze user's favorite categories
          const favoriteDests = favorites.map(f => destinations.find(d => d._id === f.destinationId)).filter(Boolean);
          const favoriteCategories = [...new Set(favoriteDests.map(d => d.category))];
          
          // Filter matching destinations that are not already saved
          let recommendations = destinations.filter(d => 
            favoriteCategories.includes(d.category) && 
            !favorites.some(f => f.destinationId === d._id)
          );

          // Fallback to top rated destinations if no favorites saved yet
          if (recommendations.length === 0) {
            recommendations = [...destinations].sort((a, b) => (b.rating || 5) - (a.rating || 5)).slice(0, 3);
          } else {
            recommendations = recommendations.slice(0, 3);
          }

          return (
            <div className="grid sm:grid-cols-3 gap-4">
              {recommendations.map((rec) => (
                <div key={rec._id} className="border border-violet-100/80 dark:border-violet-900/20 rounded-xl p-4 bg-violet-50/20 dark:bg-transparent flex flex-col gap-2 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-black uppercase bg-violet-500/10 text-violet-650 px-1.5 py-0.5 rounded border border-violet-500/20">
                      {rec.category}
                    </span>
                    <span className="text-[10px] text-amber-500 font-bold flex items-center gap-0.5">
                      ★ {rec.rating || "5.0"}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-violet-955 dark:text-white truncate">{rec.title}</h4>
                    <p className="text-[10px] text-violet-600/50 mt-0.5">{rec.city ? `${rec.city}, ${rec.country}` : rec.country}</p>
                  </div>
                  <div className="border-t border-violet-100/50 dark:border-violet-900/10 pt-2 flex items-center justify-between mt-1">
                    <span className="text-[9px] text-violet-600/50">Budget: <strong>${rec.budget}</strong></span>
                    <span className="text-[9px] text-violet-650 font-extrabold hover:underline cursor-pointer">View</span>
                  </div>
                </div>
              ))}
            </div>
          );
        })()}
      </motion.div>
    </motion.div>
  );
}
