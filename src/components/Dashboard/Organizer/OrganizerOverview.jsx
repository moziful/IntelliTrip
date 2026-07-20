"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  LuMap,
  LuUsers,
  LuStar,
  LuTrendingUp,
  LuCalendar,
  LuDollarSign,
  LuBarChart3,
  LuEye,
  LuMessageSquare,
} from "react-icons/lu";

const MOCK_STATS = [
  { label: "My Destinations", value: "8", icon: <LuMap className="h-5 w-5" />, trend: "+2", color: "violet" },
  { label: "Total Bookings", value: "142", icon: <LuUsers className="h-5 w-5" />, trend: "+18", color: "emerald" },
  { label: "Avg Rating", value: "4.7", icon: <LuStar className="h-5 w-5" />, trend: "+0.2", color: "amber" },
  { label: "Revenue", value: "$24.5k", icon: <LuDollarSign className="h-5 w-5" />, trend: "+12%", color: "rose" },
];

const MOCK_DESTINATIONS = [
  { id: 1, name: "Sunrise Beach Resort", location: "Bali, Indonesia", bookings: 48, rating: 4.8, revenue: "$8,200", status: "active" },
  { id: 2, name: "Alpine Hiking Trail", location: "Zurich, Switzerland", bookings: 32, rating: 4.6, revenue: "$5,400", status: "active" },
  { id: 3, name: "Desert Safari Camp", location: "Dubai, UAE", bookings: 62, rating: 4.9, revenue: "$10,900", status: "active" },
];

const MOCK_REVIEWS = [
  { id: 1, user: "Sarah M.", destination: "Sunrise Beach", rating: 5, comment: "Absolutely breathtaking! Best trip of my life.", date: "2 days ago" },
  { id: 2, user: "John D.", destination: "Alpine Hiking", rating: 4, comment: "Great trails but accommodation could be better.", date: "4 days ago" },
  { id: 3, user: "Emma K.", destination: "Desert Safari", rating: 5, comment: "Unforgettable experience. Highly recommended!", date: "1 week ago" },
];

const colorMap = {
  violet: { bg: "bg-violet-500/10", text: "text-violet-600 dark:text-violet-400", trend: "text-violet-500" },
  rose: { bg: "bg-rose-500/10", text: "text-rose-600 dark:text-rose-400", trend: "text-rose-500" },
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400", trend: "text-emerald-500" },
  amber: { bg: "bg-amber-500/10", text: "text-amber-600 dark:text-amber-400", trend: "text-amber-500" },
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export default function OrganizerOverview({ user }) {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
      {/* Welcome */}
      <motion.div variants={item}>
        <h1 className="text-lg font-black text-violet-955 dark:text-white">
          Organizer Hub, <span className="text-amber-600 dark:text-amber-400">{user?.name?.split(" ")[0] || "Organizer"}</span> 🗺️
        </h1>
        <p className="text-xs font-semibold text-violet-800/50 dark:text-violet-300/50 mt-1">
          Manage your destinations and track performance.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {MOCK_STATS.map((stat) => {
          const c = colorMap[stat.color];
          return (
            <div key={stat.label} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className={`h-9 w-9 rounded-xl ${c.bg} flex items-center justify-center ${c.text}`}>{stat.icon}</div>
                <span className={`text-[10px] font-black flex items-center gap-0.5 ${c.trend}`}>
                  <LuTrendingUp className="h-3 w-3" />{stat.trend}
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

      {/* Destinations Table */}
      <motion.div variants={item} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider">My Destinations</h2>
          <button className="text-[10px] font-black text-white bg-gradient-to-r from-violet-600 to-indigo-500 px-3 py-1.5 rounded-lg cursor-pointer hover:shadow-lg transition-shadow">
            + Add New
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-violet-100 dark:border-violet-900/30">
                {["Destination", "Bookings", "Rating", "Revenue", "Status"].map((h) => (
                  <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider pb-3 px-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_DESTINATIONS.map((dest) => (
                <tr key={dest.id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0">
                  <td className="py-3 px-2">
                    <div>
                      <p className="text-xs font-bold text-violet-955 dark:text-white">{dest.name}</p>
                      <p className="text-[10px] text-violet-600/50 dark:text-violet-400/50">{dest.location}</p>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className="text-xs font-bold text-violet-955 dark:text-white flex items-center gap-1">
                      <LuUsers className="h-3 w-3 text-violet-400" />{dest.bookings}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <LuStar className="h-3 w-3" />{dest.rating}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{dest.revenue}</span>
                  </td>
                  <td className="py-3 px-2">
                    <span className="text-[9px] font-black px-2 py-1 rounded-full border bg-emerald-500/10 text-emerald-600 border-emerald-500/20 capitalize">{dest.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Recent Reviews */}
      <motion.div variants={item} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-5">
        <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider mb-4">Recent Reviews</h2>
        <div className="flex flex-col gap-3">
          {MOCK_REVIEWS.map((review) => (
            <div key={review.id} className="flex items-start gap-3 p-3 rounded-xl bg-violet-50/50 dark:bg-violet-950/20 border border-violet-100/50 dark:border-violet-900/20">
              <div className="h-8 w-8 rounded-full bg-violet-500/10 flex items-center justify-center shrink-0">
                <LuMessageSquare className="h-3.5 w-3.5 text-violet-500" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-black text-violet-955 dark:text-white">{review.user}</p>
                  <span className="text-[10px] text-violet-600/50 dark:text-violet-400/50">on {review.destination}</span>
                </div>
                <div className="flex items-center gap-0.5 mt-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <LuStar key={i} className="h-3 w-3 text-amber-500 fill-amber-500" />
                  ))}
                </div>
                <p className="text-[10px] font-semibold text-violet-800/60 dark:text-violet-300/60 mt-1">{review.comment}</p>
              </div>
              <span className="text-[9px] font-bold text-violet-500/50 shrink-0">{review.date}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
